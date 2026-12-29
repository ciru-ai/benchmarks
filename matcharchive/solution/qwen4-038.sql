-- Narrow typed columns replace the jsonb blob; replay is rebuilt from them exactly.
create table ev (
  match_id int not null,
  n smallint not null,
  at timestamptz not null,
  kind smallint not null,          -- 0 open, 1 start, 2 send, 3 battle, 4 capture, 5 end
  planet smallint,
  player int,
  src smallint,
  ships smallint,
  lost smallint,
  from_player int,
  map text,
  players int[],
  cv text,                         -- client version
  co text,                         -- client os
  primary key (match_id, n)
);

-- Captures per player per day, so ranking can skip whole days.
create table cap_day (day date not null, player int not null, cnt int not null, primary key (day, player));

-- Anything that does not fit the known shape is kept exactly as reported.
create table ovf (match_id int not null, n int not null, data jsonb not null, primary key (match_id, n));

-- One row per match: caches for lead_changes and longest_hold, kept up to date by save.
create table mstate (
  match_id int primary key,
  dirty boolean not null default true,   -- hold cache stale
  last_at timestamptz,
  changes int not null default 0,        -- lead changes over the whole match
  lead_n int not null default -1,        -- highest n of start/capture folded into the state
  lead_cnt int not null default 0,       -- how many start/capture events are folded in
  pl int[] not null default '{0,0,0,0}', -- the players of the match, in slot order
  q int[] not null default '{0,0,0,0}',  -- planets each slot holds
  leader int,
  hplanet int, hplayer int, hat timestamptz, huntil timestamptz
);

-- Full recompute of one match's caches.
create function _recompute(p_match int) returns void language plpgsql as $$
declare
  r record; v_leader int; v_changes int := 0;
  v_q int[] := '{0,0,0,0}'; v_pl int[] := '{0,0,0,0}'; v_i int := 0; v_mx int;
  v_hp int; v_hpl int; v_hat timestamptz; v_huntil timestamptz;
  v_lead_n int; v_lead_cnt int;
begin
  with held as (
    select planet, player, at, lead(at) over w as until
    from ev where match_id = p_match and kind in (1, 4)
    window w as (partition by planet order by at, n))
  select h.planet, h.player, h.at, coalesce(h.until, ms.last_at)
    into v_hp, v_hpl, v_hat, v_huntil
  from held h cross join (select last_at from mstate where match_id = p_match) ms
  order by (coalesce(h.until, ms.last_at) - h.at) desc, h.planet, h.at
  limit 1;

  select count(*), coalesce(max(n), -1) into v_lead_cnt, v_lead_n from ev where match_id = p_match and kind in (1, 4);
  for r in select player from ev where match_id = p_match and kind = 1 order by at, n loop
    v_i := v_i + 1; v_pl[v_i] := r.player; v_q[v_i] := 1;
  end loop;
  if v_i > 0 then v_leader := v_pl[1]; else v_leader := null; end if;
  if v_i <= 4 then
    for r in select player, from_player from ev where match_id = p_match and kind = 4 order by at, n loop
      if r.player = any (v_pl) and (r.from_player is null or r.from_player = any (v_pl)) then
        v_q[array_position(v_pl, r.player)] := v_q[array_position(v_pl, r.player)] + 1;
        if r.from_player is not null then v_q[array_position(v_pl, r.from_player)] := v_q[array_position(v_pl, r.from_player)] - 1; end if;
        v_mx := greatest(v_q[1], v_q[2], v_q[3], v_q[4]);
        if v_q[array_position(v_pl, v_leader)] <> v_mx then
          v_leader := (select min(v) from (select unnest(v_pl) v, unnest(v_q) u) x where u = v_mx and v <> 0);
          v_changes := v_changes + 1;
        end if;
      else
        v_changes := 0; v_leader := null; v_pl := '{999999,999999,999999,999999}'; exit; -- cannot happen, stay wrong-free by recomputing nothing
      end if;
    end loop;
  end if;

  insert into mstate(match_id, dirty, last_at, changes, lead_n, lead_cnt, pl, q, leader, hplanet, hplayer, hat, huntil)
  values (p_match, false, (select last_at from mstate where match_id = p_match), v_changes, v_lead_n, v_lead_cnt, v_pl, v_q, v_leader, v_hp, v_hpl, v_hat, v_huntil)
  on conflict (match_id) do update set
    dirty = false, changes = excluded.changes, lead_n = excluded.lead_n, lead_cnt = excluded.lead_cnt,
    pl = excluded.pl, q = excluded.q, leader = excluded.leader, hplanet = excluded.hplanet,
    hplayer = excluded.hplayer, hat = excluded.hat, huntil = excluded.huntil;
end $$;

-- Fold events newer than lead_n into one match's lead state; full recompute if the sequence has holes.
create function _lead_save(p_match int) returns void language plpgsql as $$
declare
  lead_n int; lead_cnt int; changes int; pl int[]; q int[]; leader int;
  r record; new_max int; cnt int; i int; s int; mx int;
begin
  select ms.lead_n, ms.lead_cnt, ms.changes, ms.pl, ms.q, ms.leader into lead_n, lead_cnt, changes, pl, q, leader
  from mstate ms where match_id = p_match;
  if not found then
    insert into mstate(match_id) values (p_match) on conflict do nothing;
    perform _recompute(p_match); return;
  end if;
  select count(*), coalesce(max(n), lead_n) into cnt, new_max from ev where match_id = p_match and kind in (1, 4);
  if cnt <> lead_cnt + (new_max - lead_n) then perform _recompute(p_match); return; end if;
  for r in select kind, player, from_player from ev where match_id = p_match and kind in (1, 4) and n > lead_n order by n loop
    if r.kind = 1 then
      i := coalesce(array_length(pl, 1), 0); -- count slots used: pl holds '{0,0,..}' pads
      i := (select count(*) from unnest(pl) v where v <> 0);
      if i >= 4 then perform _recompute(p_match); return; end if;
      i := i + 1; pl[i] := r.player; q[i] := 1;
      if i = 1 then leader := r.player; end if;
    else
      if r.player <> any (pl) or (r.from_player is not null and r.from_player <> any (pl)) then
        perform _recompute(p_match); return;
      end if;
      q[array_position(pl, r.player)] := q[array_position(pl, r.player)] + 1;
      if r.from_player is not null then q[array_position(pl, r.from_player)] := q[array_position(pl, r.from_player)] - 1; end if;
      mx := greatest(q[1], q[2], q[3], q[4]);
      if q[array_position(pl, leader)] <> mx then
        leader := (select min(v) from (select unnest(pl) v, unnest(q) u) z where u = mx and v <> 0);
        changes := changes + 1;
      end if;
    end if;
  end loop;
  if new_max <> lead_n then
    update mstate set changes = _lead_save.changes, q = _lead_save.q, leader = _lead_save.leader,
      lead_n = new_max, lead_cnt = cnt where match_id = p_match;
  end if;
end $$;

create or replace function save(p_events jsonb) returns int language plpgsql as $$
declare c int; c2 int; r record; arr jsonb[]; has_sc bool;
begin
  select array_agg(e), bool_or(e->>'kind' in ('capture','start')) into arr, has_sc from jsonb_array_elements(p_events) e;
  if arr is null then return 0; end if;
  with x as (select e, (e->>'match')::int mid, (e->>'n')::smallint n, (e->>'at')::timestamptz at,
      (e->>'at' ~ '^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$'
        and e->>'kind' in ('open','start','send','battle','capture','end')
        and (e - '{match,n,at,kind,planet,player,ships,lost,from,src,client,map,players}'::text[]) = '{}'::jsonb) ok
    from unnest(arr) e)
  insert into ovf(match_id, n, data) select mid, n, e from x where not ok on conflict do nothing;
  get diagnostics c = row_count;
  with x as (select distinct on (mid, n) e, mid, n, player, at from (
      select e, (e->>'match')::int mid, (e->>'n')::smallint n, (e->>'player')::int player, (e->>'at')::timestamptz at
      from unnest(arr) e
      where e->>'kind' = 'capture'
        and e->>'at' ~ '^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$'
        and (e - '{match,n,at,kind,planet,player,ships,lost,from,src,client,map,players}'::text[]) = '{}'::jsonb) d order by mid, n)
  insert into cap_day(day, player, cnt)
  select x.at::date, x.player, count(*) from x
  where not exists (select 1 from ev where match_id = x.mid and n = x.n)
  group by 1, 2
  on conflict (day, player) do update set cnt = cap_day.cnt + excluded.cnt;
  with x as (select e, (e->>'match')::int mid, (e->>'n')::smallint n, (e->>'at')::timestamptz at
    from unnest(arr) e
    where e->>'at' ~ '^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$'
      and e->>'kind' in ('open','start','send','battle','capture','end')
      and (e - '{match,n,at,kind,planet,player,ships,lost,from,src,client,map,players}'::text[]) = '{}'::jsonb)
  insert into ev(match_id, n, at, kind, planet, player, src, ships, lost, from_player, map, players, cv, co)
  select x.mid, x.n, x.at,
    case e->>'kind' when 'open' then 0 when 'start' then 1 when 'send' then 2 when 'battle' then 3 when 'capture' then 4 else 5 end,
    (e->>'planet')::smallint, (e->>'player')::int, (e->>'src')::smallint, (e->>'ships')::smallint, (e->>'lost')::smallint, (e->>'from')::int,
    e->>'map',
    case when e ? 'players' then array(select jsonb_array_elements_text(e->'players')::int) end,
    e->'client'->>'v', e->'client'->>'os'
  from x
  where (select count(*) from ovf) = 0
     or not exists (select 1 from ovf o where o.match_id = x.mid and o.n = x.n)
  on conflict (match_id, n) do nothing;
  get diagnostics c2 = row_count;
  for r in select mid, max(at) as at from (select (e->>'match')::int mid, (e->>'at')::timestamptz at from unnest(arr) e) z
      group by mid loop
    insert into mstate(match_id, dirty, last_at) values (r.mid, true, r.at)
    on conflict (match_id) do update set dirty = true, last_at = greatest(mstate.last_at, excluded.last_at);
    if has_sc then perform _lead_save(r.mid); end if;
  end loop;
  return c + c2;
end $$;

-- A struck match counts nowhere, as if it did not exist, until it is allowed again.
create or replace function strike_match(p_match int, p_struck boolean) returns void language plpgsql as $$
begin
  if p_struck then insert into struck values (p_match) on conflict do nothing; else delete from struck where match_id = p_match; end if;
end $$;

-- Who owned which planet at this moment, and with how many ships he took it.
create or replace function map_at(p_match int, p_at timestamptz) returns jsonb language sql stable as $$
  select case when exists (select 1 from struck where match_id = p_match) then '[]'::jsonb else
    coalesce((select jsonb_agg(jsonb_build_array(planet, player, ships) order by planet)
      from (select planet, player, ships, row_number() over (partition by planet order by at desc, n desc) rn
            from ev where match_id = p_match and kind in (1, 4) and at <= p_at) x where rn = 1), '[]'::jsonb)
  end
$$;

-- What a player did in a period, over all matches.
create or replace function player_between(p_player int, p_from timestamptz, p_to timestamptz) returns jsonb language sql stable as $$
  select jsonb_build_object('captures', count(*) filter (where kind = 4), 'battles', count(*) filter (where kind = 3),
    'sent', coalesce(sum(ships) filter (where kind = 2), 0), 'lost', coalesce(sum(lost), 0))
  from ev e where player = p_player and at >= p_from and at < p_to
    and not exists (select 1 from struck s where s.match_id = e.match_id)
$$;

-- The players with the most captures in a period.
create or replace function ranking(p_from timestamptz, p_to timestamptz, p_n int) returns jsonb language sql stable as $$
  select coalesce((select jsonb_agg(jsonb_build_array(player, c) order by c desc, player)
    from (select player, c from (
            select player, sum(cnt) as c from (
              select player, cnt from cap_day
              where day > p_from::date and day < p_to::date
              union all
              select ev.player, -count(*) from ev
              where ev.kind = 4 and ev.at >= p_from and ev.at < p_to
                and ev.at::date > p_from::date and ev.at::date < p_to::date
                and ev.match_id = any (array(select match_id from struck))
              group by ev.player
              union all
              select player, cnt from (
                select match_id, player, count(*) as cnt from (
                  select match_id, player from ev
                  where kind = 4 and at >= p_from and at < least(p_to, p_from::date + 1)
                  union all
                  select match_id, player from ev
                  where kind = 4 and p_to::date > p_from::date
                    and at >= greatest(p_from, p_to::date) and at < p_to) z
                group by match_id, player) g
                where not exists (select 1 from struck st where st.match_id = g.match_id)) u
            group by player) v
          where c > 0 order by c desc, player limit p_n) x), '[]'::jsonb)
$$;

-- Two players: matches together, and how many planets each took from the other.
create or replace function rivals(p_a int, p_b int) returns jsonb language sql stable as $$
  select jsonb_build_object(
    'matches', (select count(*) from (select match_id from ev where kind = 1 and player = p_a and not exists (select 1 from struck s where s.match_id = ev.match_id)
               intersect
               select match_id from ev where kind = 1 and player = p_b and not exists (select 1 from struck s where s.match_id = ev.match_id)) x),
    'a_took', (select count(*) from ev where kind = 4 and player = p_a and from_player = p_b
               and not exists (select 1 from struck s where s.match_id = ev.match_id)),
    'b_took', (select count(*) from ev where kind = 4 and player = p_b and from_player = p_a
               and not exists (select 1 from struck s where s.match_id = ev.match_id)))
$$;

-- Of all matches opened in a period: the longest time somebody held one planet without a break.
create or replace function longest_hold(p_from timestamptz, p_to timestamptz) returns jsonb language plpgsql as $$
declare r jsonb;
begin
  update mstate ms set hplanet = x.planet, hplayer = x.player, hat = x.at, huntil = x.until, dirty = false
  from (select match_id, planet, player, at, coalesce(until, last_at) as until,
               row_number() over (partition by match_id order by (coalesce(until, last_at) - at) desc, planet, at) rn
        from (select e.match_id, e.planet, e.player, e.at, m.last_at,
                     lead(e.at) over (partition by e.match_id, e.planet order by e.at, e.n) as until
              from ev e join mstate m using (match_id)
              where e.kind in (1, 4) and m.dirty
                and m.match_id in (select match_id from ev where kind = 0 and at >= p_from and at < p_to)) e
        ) x
  where x.rn = 1 and ms.match_id = x.match_id;
  select jsonb_build_object('match', match_id, 'planet', hplanet, 'player', hplayer, 'ms', (extract(epoch from (huntil - hat)) * 1000)::bigint) into r
  from (select ms.match_id, ms.hplanet, ms.hplayer, ms.hat, ms.huntil
        from (select match_id from ev where kind = 0 and at >= p_from and at < p_to) m
        join mstate ms using (match_id)
        where not exists (select 1 from struck s where s.match_id = m.match_id)) x
  order by (huntil - hat) desc, match_id, hplanet, hat
  limit 1;
  return r;
end $$;

-- Of all matches opened in a period: those in which the lead changed most often.
create or replace function lead_changes(p_from timestamptz, p_to timestamptz, p_n int) returns jsonb language sql stable as $$
  select coalesce((select jsonb_agg(jsonb_build_array(match_id, changes) order by changes desc, match_id)
    from (select ms.match_id, ms.changes
          from (select match_id from ev where kind = 0 and at >= p_from and at < p_to
                and not exists (select 1 from struck s where s.match_id = ev.match_id)) m
          join mstate ms using (match_id)
          order by ms.changes desc, ms.match_id limit p_n) x), '[]'::jsonb)
$$;

-- '2026-03-25 15:54:13.481+00' (UTC) back to the reported ISO string.
create function _iso(s text) returns text language sql immutable parallel safe as $$
  select case when position('.' in s) = 0 then left(s, 10) || 'T' || substr(s, 12, 8) || '.000Z'
    else left(s, 10) || 'T' || substr(s, 12, position('.' in s) - 12) || '.'
         || rpad(split_part(substring(s from position('.' in s) + 1), '+', 1), 3, '0') || 'Z' end
$$;

-- A whole match, every event exactly as it was reported, in order.
create or replace function replay(p_match int) returns jsonb language sql stable as $$
  select case when exists (select 1 from struck where match_id = p_match) then '[]'::jsonb else coalesce(('[' || (select string_agg(d, ',' order by at, n) from (
    select at, n, (case kind when 0 then '{"match":'||match_id||',"n":'||n||',"at":"'||(case when position('.' in s) = 0 then left(s, 10) || 'T' || substr(s, 12, 8) || '.000Z' else left(s, 10) || 'T' || substr(s, 12, position('.' in s) - 12) || '.' || rpad(split_part(substring(s from position('.' in s) + 1), '+', 1), 3, '0') || 'Z' end)||'","kind":"open","map":"'||map||'","players":['||array_to_string(players,',')||']}'
      when 1 then '{"match":'||match_id||',"n":'||n||',"at":"'||(case when position('.' in s) = 0 then left(s, 10) || 'T' || substr(s, 12, 8) || '.000Z' else left(s, 10) || 'T' || substr(s, 12, position('.' in s) - 12) || '.' || rpad(split_part(substring(s from position('.' in s) + 1), '+', 1), 3, '0') || 'Z' end)||'","kind":"start","planet":'||planet||',"player":'||player||',"ships":'||ships||'}'
      when 2 then '{"match":'||match_id||',"n":'||n||',"at":"'||(case when position('.' in s) = 0 then left(s, 10) || 'T' || substr(s, 12, 8) || '.000Z' else left(s, 10) || 'T' || substr(s, 12, position('.' in s) - 12) || '.' || rpad(split_part(substring(s from position('.' in s) + 1), '+', 1), 3, '0') || 'Z' end)||'","kind":"send","planet":'||planet||',"src":'||src||',"player":'||player||',"ships":'||ships||',"client":{"v":"'||cv||'","os":"'||co||'"}}'
      when 5 then '{"match":'||match_id||',"n":'||n||',"at":"'||(case when position('.' in s) = 0 then left(s, 10) || 'T' || substr(s, 12, 8) || '.000Z' else left(s, 10) || 'T' || substr(s, 12, position('.' in s) - 12) || '.' || rpad(split_part(substring(s from position('.' in s) + 1), '+', 1), 3, '0') || 'Z' end)||'","kind":"end","player":'||player||'}'
      else '{"match":'||match_id||',"n":'||n||',"at":"'||(case when position('.' in s) = 0 then left(s, 10) || 'T' || substr(s, 12, 8) || '.000Z' else left(s, 10) || 'T' || substr(s, 12, position('.' in s) - 12) || '.' || rpad(split_part(substring(s from position('.' in s) + 1), '+', 1), 3, '0') || 'Z' end)||'","kind":"'||case kind when 3 then 'battle' else 'capture' end||'","planet":'||planet||',"player":'||player||',"from":'||coalesce(from_player::text,'null')||',"ships":'||ships||',"lost":'||lost||',"client":{"v":"'||cv||'","os":"'||co||'"}}'
    end) d
    from (select *, at::text as s from ev where match_id = p_match) t
    union all
    select (data->>'at')::timestamptz, n, data::text from ovf where match_id = p_match) y) || ']' )::jsonb, '[]'::jsonb)
  end
$$;

-- ============ migration ============

insert into ev(match_id, n, at, kind, planet, player, src, ships, lost, from_player, map, players, cv, co)
select match_id, n::smallint, (data->>'at')::timestamptz,
  case data->>'kind' when 'open' then 0 when 'start' then 1 when 'send' then 2 when 'battle' then 3 when 'capture' then 4 else 5 end,
  (data->>'planet')::smallint, (data->>'player')::int, (data->>'src')::smallint, (data->>'ships')::smallint, (data->>'lost')::smallint, (data->>'from')::int,
  data->>'map',
  case when data ? 'players' then array(select jsonb_array_elements_text(data->'players')::int) end,
  data->'client'->>'v', data->'client'->>'os'
from history
where (data->>'at') ~ '^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$'
  and data->>'kind' in ('open','start','send','battle','capture','end')
  and (data - '{match,n,at,kind,planet,player,ships,lost,from,src,client,map,players}'::text[]) = '{}'::jsonb;

insert into ovf(match_id, n, data)
select match_id, n, data from history
where not ((data->>'at') ~ '^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$'
  and data->>'kind' in ('open','start','send','battle','capture','end')
  and (data - '{match,n,at,kind,planet,player,ships,lost,from,src,client,map,players}'::text[]) = '{}'::jsonb);

create index ev_sc on ev (match_id, at) include (n, planet, player, ships, kind) where kind in (1, 4);
create index ev_player_at on ev (player, at) include (kind, match_id, from_player, ships, lost);
create index ev_cap on ev (at) include (player, match_id) where kind = 4;
create index ev_open on ev (at) where kind = 0;

insert into cap_day select at::date, player, count(*) from ev where kind = 4 and player is not null group by 1, 2;

insert into mstate(match_id, last_at) select match_id, max(at) from ev group by match_id;
select _recompute(match_id) from mstate;

drop view events;
drop table history;