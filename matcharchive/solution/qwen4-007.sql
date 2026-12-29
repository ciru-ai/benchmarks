-- Narrow typed columns replace the jsonb blob; replay is rebuilt from them exactly.
create table ev (
  match_id int not null,
  n int not null,
  at timestamptz not null,
  kind smallint not null,          -- 0 open, 1 start, 2 send, 3 battle, 4 capture, 5 end
  planet int,
  player int,
  src smallint,
  ships int,
  lost int,
  from_player int,
  map text,
  players int[],
  cv text,                         -- client version
  co text,                         -- client os
  primary key (match_id, n)
);

-- Anything that does not fit the known shape is kept exactly as reported.
create table ovf (match_id int not null, n int not null, data jsonb not null, primary key (match_id, n));

-- One row per match: maintenance of the caches in lead_changes / longest_hold.
create table mstate (
  match_id int primary key,
  dirty boolean not null default true,
  last_at timestamptz,
  changes int not null default 0,
  hplanet int, hplayer int, hat timestamptz, huntil timestamptz
);

-- Recompute the cached answers for one match from its events.
create function _recompute(p_match int) returns void language plpgsql as $$
declare
  r record; leader int; changes int := 0;
  q int[] := '{0,0,0,0}'; players int[] := '{0,0,0,0}'; i int := 0; mx int; s int;
  hp int; hpl int; hat timestamptz; huntil timestamptz;
begin
  -- Longest hold: interval per (planet), until the next start/capture of it or the last event.
  with held as (
    select planet, player, at, lead(at) over w as until
    from ev where match_id = p_match and kind in (1, 4)
    window w as (partition by planet order by at, n))
  select h.planet, h.player, h.at, coalesce(h.until, ms.last_at)
    into hp, hpl, hat, huntil
  from held h cross join (select last_at from mstate where match_id = p_match) ms
  order by (coalesce(h.until, ms.last_at) - h.at) desc, h.planet, h.at
  limit 1;

  -- Lead changes: only capture events can change the leader. Every player starts with one planet.
  for r in select player from ev where match_id = p_match and kind = 1 order by at, n loop
    i := i + 1; players[i] := r.player; q[i] := 1;
  end loop;
  if i > 0 then leader := players[1]; end if;
  for r in select player, from_player from ev where match_id = p_match and kind = 4 order by at, n loop
    q[array_position(players, r.player)] := q[array_position(players, r.player)] + 1;
    if r.from_player is not null then
      q[array_position(players, r.from_player)] := q[array_position(players, r.from_player)] - 1;
    end if;
    mx := greatest(q[1], q[2], q[3], q[4]);
    if q[array_position(players, leader)] <> mx then
      leader := (select min(v) from (select unnest(players) v, unnest(q) u) x where u = mx and v <> 0);
      changes := changes + 1;
    end if;
  end loop;

  insert into mstate(match_id, dirty, changes, hplanet, hplayer, hat, huntil)
  values (p_match, false, changes, hp, hpl, hat, huntil)
  on conflict (match_id) do update set
    dirty = false, changes = excluded.changes, hplanet = excluded.hplanet,
    hplayer = excluded.hplayer, hat = excluded.hat, huntil = excluded.huntil;
end $$;

create or replace function save(p_events jsonb) returns int language plpgsql as $$
declare c int; c2 int;
begin
  with x as (
    select e, (e->>'match')::int mid, (e->>'n')::int n, (e->>'at')::timestamptz at,
      (e->>'at' ~ '^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$'
        and e->>'kind' in ('open','start','send','battle','capture','end')
        and (e - '{match,n,at,kind,planet,player,ships,lost,from,src,client,map,players}'::text[]) = '{}'::jsonb) ok
    from jsonb_array_elements(p_events) e)
  insert into ovf(match_id, n, data) select mid, n, e from x where not ok on conflict do nothing;
  get diagnostics c = row_count;
  with x as (
    select e, (e->>'match')::int mid, (e->>'n')::int n, (e->>'at')::timestamptz at
    from jsonb_array_elements(p_events) e
    where e->>'at' ~ '^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$'
      and e->>'kind' in ('open','start','send','battle','capture','end')
      and (e - '{match,n,at,kind,planet,player,ships,lost,from,src,client,map,players}'::text[]) = '{}'::jsonb)
  insert into ev(match_id, n, at, kind, planet, player, src, ships, lost, from_player, map, players, cv, co)
  select x.mid, x.n, x.at,
    case e->>'kind' when 'open' then 0 when 'start' then 1 when 'send' then 2 when 'battle' then 3 when 'capture' then 4 else 5 end,
    (e->>'planet')::int, (e->>'player')::int, (e->>'src')::smallint, (e->>'ships')::int, (e->>'lost')::int, (e->>'from')::int,
    e->>'map',
    case when e ? 'players' then array(select jsonb_array_elements_text(e->'players')::int) end,
    e->'client'->>'v', e->'client'->>'os'
  from x
  where not exists (select 1 from ovf o where o.match_id = x.mid and o.n = x.n)
  on conflict (match_id, n) do nothing;
  get diagnostics c2 = row_count;
  with x as (
    select (e->>'match')::int mid, (e->>'at')::timestamptz at from jsonb_array_elements(p_events) e)
  insert into mstate(match_id, dirty, last_at)
  select mid, true, max(at) from x group by mid
  on conflict (match_id) do update set dirty = true, last_at = greatest(mstate.last_at, excluded.last_at);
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
    from (select player, count(*) as c from ev where kind = 4 and at >= p_from and at < p_to
          and not exists (select 1 from struck s where s.match_id = ev.match_id)
          group by player order by c desc, player limit p_n) x), '[]'::jsonb)
$$;

-- Two players: matches together, and how many planets each took from the other.
create or replace function rivals(p_a int, p_b int) returns jsonb language sql stable as $$
  select jsonb_build_object(
    'matches', (select count(*) from (select match_id from ev where kind = 1 and player = p_a and not exists (select 1 from struck s where s.match_id = ev.match_id) intersect select match_id from ev where kind = 1 and player = p_b and not exists (select 1 from struck s where s.match_id = ev.match_id)) x),
    'a_took', (select count(*) from ev where kind = 4 and player = p_a and from_player = p_b
               and not exists (select 1 from struck s where s.match_id = ev.match_id)),
    'b_took', (select count(*) from ev where kind = 4 and player = p_b and from_player = p_a
               and not exists (select 1 from struck s where s.match_id = ev.match_id)))
$$;

-- Of all matches opened in a period: the longest time somebody held one planet without a break.
create or replace function longest_hold(p_from timestamptz, p_to timestamptz) returns jsonb language plpgsql as $$
declare r jsonb;
begin
  perform _recompute(match_id) from (select distinct e.match_id from ev e join mstate ms using (match_id)
    where ms.dirty and e.kind = 0 and e.at >= p_from and e.at < p_to) d;
  select jsonb_build_object('match', match_id, 'planet', hplanet, 'player', hplayer, 'ms', (extract(epoch from (huntil - hat)) * 1000)::bigint) into r
  from (select ms.match_id, ms.last_at, ms.changes, ms.hplanet, ms.hplayer, ms.hat, ms.huntil from (select match_id from ev where kind = 0 and at >= p_from and at < p_to) m
        join mstate ms using (match_id)
        where not exists (select 1 from struck s where s.match_id = m.match_id)) x
  order by (huntil - hat) desc, match_id, hplanet, hat
  limit 1;
  return r;
end $$;

-- Of all matches opened in a period: those in which the lead changed most often.
create or replace function lead_changes(p_from timestamptz, p_to timestamptz, p_n int) returns jsonb language plpgsql as $$
declare found jsonb;
begin
  perform _recompute(match_id) from (select distinct e.match_id from ev e join mstate ms using (match_id)
    where ms.dirty and e.kind = 0 and e.at >= p_from and e.at < p_to) d;
  select coalesce(jsonb_agg(jsonb_build_array(match_id, changes) order by changes desc, match_id), '[]'::jsonb) into found
  from (select m.match_id, ms.changes from (select match_id from ev where kind = 0 and at >= p_from and at < p_to
          and not exists (select 1 from struck s where s.match_id = ev.match_id)) m
        join mstate ms using (match_id)
        order by ms.changes desc, m.match_id limit p_n) x;
  return found;
end $$;

-- A whole match, every event exactly as it was reported, in order.
create or replace function replay(p_match int) returns jsonb language sql stable as $$
  select case when exists (select 1 from struck where match_id = p_match) then '[]'::jsonb else coalesce((select jsonb_agg(d order by at, n) from (
    select at, n, case kind when 0 then jsonb_build_object('match', match_id, 'n', n, 'at', to_char(at, 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'), 'kind', 'open', 'map', map, 'players', to_jsonb(players))
      when 1 then jsonb_build_object('match', match_id, 'n', n, 'at', to_char(at, 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'), 'kind', 'start', 'planet', planet, 'player', player, 'ships', ships)
      when 2 then jsonb_build_object('match', match_id, 'n', n, 'at', to_char(at, 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'), 'kind', 'send', 'planet', planet, 'src', src, 'player', player, 'ships', ships, 'client', jsonb_build_object('v', cv, 'os', co))
      when 5 then jsonb_build_object('match', match_id, 'n', n, 'at', to_char(at, 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'), 'kind', 'end', 'player', player)
      else jsonb_build_object('match', match_id, 'n', n, 'at', to_char(at, 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'), 'kind', case kind when 3 then 'battle' else 'capture' end, 'planet', planet, 'player', player, 'from', from_player, 'ships', ships, 'lost', lost, 'client', jsonb_build_object('v', cv, 'os', co))
    end d
    from ev where match_id = p_match
    union all
    select (data->>'at')::timestamptz, n, data from ovf where match_id = p_match) y) , '[]'::jsonb)
  end
$$;

-- ============ migration ============

-- Load the old archive into the new one.
insert into ev(match_id, n, at, kind, planet, player, src, ships, lost, from_player, map, players, cv, co)
select match_id, n, (data->>'at')::timestamptz,
  case data->>'kind' when 'open' then 0 when 'start' then 1 when 'send' then 2 when 'battle' then 3 when 'capture' then 4 else 5 end,
  (data->>'planet')::int, (data->>'player')::int, (data->>'src')::smallint, (data->>'ships')::int, (data->>'lost')::int, (data->>'from')::int,
  data->>'map',
  case when data ? 'players' then array(select jsonb_array_elements_text(data->'players')::int) end,
  data->'client'->>'v', data->'client'->>'os'
from history
where (data->>'at') ~ '^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$'
  and data->>'kind' in ('open','start','send','battle','capture','end')
  and  (data - '{match,n,at,kind,planet,player,ships,lost,from,src,client,map,players}'::text[]) = '{}'::jsonb;

insert into ovf(match_id, n, data)
select match_id, n, data from history
where not ((data->>'at') ~ '^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$'
  and data->>'kind' in ('open','start','send','battle','capture','end')
  and  (data - '{match,n,at,kind,planet,player,ships,lost,from,src,client,map,players}'::text[]) = '{}'::jsonb);

create index ev_kind_at on ev (at) include (player) where kind = 4;
create index ev_player_at on ev (player, at) include (kind, match_id, from_player);
create index ev_sc on ev (match_id, n) include (at, planet, player, ships) where kind in (1, 4);

insert into mstate(match_id, last_at) select match_id, max(at) from ev group by match_id;
select _recompute(match_id) from mstate;

drop view events;
drop table history;