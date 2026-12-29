-- Typed event storage, compact per-match replay data, and incrementally maintained match summaries.
drop function if exists save(int) cascade;
drop function if exists save(jsonb) cascade;
drop function if exists strike_match(int, boolean) cascade;
drop function if exists map_at(int, timestamptz) cascade;
drop function if exists player_between(int, timestamptz, timestamptz) cascade;
drop function if exists ranking(timestamptz, timestamptz, int) cascade;
drop function if exists rivals(int, int) cascade;
drop function if exists longest_hold(timestamptz, timestamptz) cascade;
drop function if exists lead_changes(timestamptz, timestamptz, int) cascade;
drop function if exists replay(int) cascade;
drop view if exists events cascade;
create table old_struck as select * from struck;
drop table struck;

create table ev (
  match_id int not null,
  n int not null,
  at timestamptz not null,
  kind text not null,
  planet int,
  player int,
  from_player int,
  ships int,
  lost int,
  primary key (match_id, n)
);

create table replay_data (
  match_id int primary key,
  events jsonb not null,
  last_at timestamptz not null,
  last_n int not null
);
alter table replay_data set (toast_tuple_target = 4096);

create table replay_delta (
  match_id int not null,
  n int not null,
  data jsonb not null,
  primary key (match_id, n)
);

create table struck (match_id int primary key);
insert into struck select * from old_struck;

create table match_info (
  match_id int primary key,
  open_first timestamptz,
  open_last timestamptz,
  last_at timestamptz,
  last_n int not null default -2147483648,
  lead_changes int not null default 0,
  lead_counts jsonb not null default '{}',
  lead_leader int,
  best_planet int,
  best_player int,
  best_at timestamptz,
  best_until timestamptz
);

create table match_player (
  player int not null,
  match_id int not null,
  primary key (player, match_id)
);

create table hold_state (
  match_id int not null,
  planet int not null,
  player int not null,
  started_at timestamptz not null,
  primary key (match_id, planet)
);

create table player_bucket (
  match_id int not null,
  player int not null,
  bucket timestamptz not null,
  captures bigint not null,
  battles bigint not null,
  sent bigint not null,
  lost bigint not null,
  primary key (match_id, player, bucket)
);
create index player_bucket_at on player_bucket (player, bucket) include (captures, battles, sent, lost, match_id);

create table rival_capture (
  a int not null,
  b int not null,
  lower_took bigint not null,
  upper_took bigint not null,
  primary key (a, b)
);

create table planet_list (planet int primary key);

-- The indexes are deliberately narrow and covering for their respective questions.
create index ev_player_at on ev (player, at) where player is not null;
create index ev_capture_at on ev (at) include (player, match_id) where kind = 'capture';
create index ev_ownership on ev (match_id, planet, at desc, n desc) include (player, ships) where kind in ('start', 'capture');
create index match_info_open on match_info (open_first, open_last) where open_first is not null;

-- Recompute the two order-dependent summaries for one match.  Only matches with
-- newly accepted events call this function.
create or replace function refresh_match(p_match int) returns void language plpgsql as $$
declare
  v_last timestamptz;
  v_last_n int := -2147483648;
  v_open_first timestamptz;
  v_open_last timestamptz;
  v_have jsonb := '{}';
  v_leader int := null;
  v_best int;
  v_changes int := 0;
  v_best_ms_interval interval;
  v_best_planet int := null;
  v_best_player int := null;
  v_best_at timestamptz := null;
  v_best_until timestamptz := null;
  v_prev jsonb := '{}';
  v_old jsonb;
  v_duration interval;
  v_e record;
  v_key text;
  v_value text;
begin
  select min(at) filter (where kind = 'open'), max(at) filter (where kind = 'open'), max(at), max(n)
    into v_open_first, v_open_last, v_last, v_last_n from ev where match_id = p_match;
  if v_last is null then return; end if;

  for v_e in
    select planet, player, from_player, at
    from ev where match_id = p_match and kind in ('start', 'capture')
    order by at, n
  loop
    v_have := jsonb_set(v_have, array[v_e.player::text],
      to_jsonb(coalesce((v_have->>v_e.player::text)::int, 0) + 1));
    if v_e.from_player is not null then
      v_have := jsonb_set(v_have, array[v_e.from_player::text],
        to_jsonb(coalesce((v_have->>v_e.from_player::text)::int, 0) - 1));
    end if;
    select (x.k)::int into v_best
    from jsonb_each_text(v_have) as x(k, v)
    order by (x.v)::int desc, ((x.k)::int = v_leader) desc nulls last, (x.k)::int
    limit 1;
    if v_leader is not null and v_best <> v_leader then
      v_changes := v_changes + 1;
    end if;
    v_leader := v_best;

    -- Close only the preceding segment for this planet; other planets remain held.
    v_old := v_prev->>v_e.planet::text;
    if v_old is not null then
      v_duration := v_e.at - (v_old::jsonb->>1)::timestamptz;
      if v_best_at is null or v_duration > v_best_ms_interval
         or (v_duration = v_best_ms_interval and (v_e.planet < v_best_planet
             or (v_e.planet = v_best_planet and (v_old::jsonb->>1)::timestamptz < v_best_at))) then
        v_best_ms_interval := v_duration;
        v_best_planet := v_e.planet;
        v_best_player := (v_old::jsonb->0)::int;
        v_best_at := (v_old::jsonb->>1)::timestamptz;
        v_best_until := v_e.at;
      end if;
    end if;
    v_prev := jsonb_set(v_prev, array[v_e.planet::text],
      jsonb_build_array(v_e.player, to_jsonb(v_e.at)));
  end loop;

  for v_key, v_value in select key, value from jsonb_each_text(v_prev) loop
    v_duration := v_last - (v_value::jsonb->>1)::timestamptz;
    if v_best_at is null or v_duration > v_best_ms_interval
       or (v_duration = v_best_ms_interval and ((v_key::int) < v_best_planet
           or ((v_key::int) = v_best_planet and (v_value::jsonb->>1)::timestamptz < v_best_at))) then
      v_best_ms_interval := v_duration;
      v_best_planet := v_key::int;
      v_best_player := (v_value::jsonb->0)::int;
      v_best_at := (v_value::jsonb->>1)::timestamptz;
      v_best_until := v_last;
    end if;
  end loop;

  insert into match_info (match_id, open_first, open_last, last_at, last_n, lead_changes, lead_counts, lead_leader,
                          best_planet, best_player, best_at, best_until)
  values (p_match, v_open_first, v_open_last, v_last, v_last_n, v_changes, v_have, v_leader,
          v_best_planet, v_best_player, v_best_at, v_best_until)
  on conflict (match_id) do update set
    open_first = excluded.open_first, open_last = excluded.open_last,
    last_at = excluded.last_at, last_n = excluded.last_n,
    lead_changes = excluded.lead_changes, lead_counts = excluded.lead_counts, lead_leader = excluded.lead_leader,
    best_planet = excluded.best_planet, best_player = excluded.best_player,
    best_at = excluded.best_at, best_until = excluded.best_until;

  delete from hold_state where match_id = p_match;
  insert into hold_state (match_id, planet, player, started_at)
  select p_match, (x.v_key)::int, (x.v_value::jsonb->0)::int, (x.v_value::jsonb->>1)::timestamptz
  from jsonb_each_text(v_prev) as x(v_key, v_value);
end $$;

-- Fast path for a report whose events are all after the match's current end.
-- The caller passes only newly inserted events, already in (at,n) order.
create or replace function refresh_added(p_match int, p_events jsonb) returns void language plpgsql as $$
declare
  v_last timestamptz;
  v_last_n int := -2147483648;
  v_open_first timestamptz;
  v_open_last timestamptz;
  v_counts jsonb := '{}';
  v_leader int := null;
  v_changes int := 0;
  v_best_interval interval;
  v_best_planet int := null;
  v_best_player int := null;
  v_best_at timestamptz := null;
  v_best_until timestamptz := null;
  v_duration interval;
  v_e record;
  v_candidate record;
  v_hold_player int;
  v_hold_started timestamptz;
  v_best int;
begin
  select last_at, last_n, open_first, open_last, lead_changes, lead_counts, lead_leader,
         best_interval, best_planet, best_player, best_at, best_until
  into v_last, v_last_n, v_open_first, v_open_last, v_changes, v_counts, v_leader,
       v_best_interval, v_best_planet, v_best_player, v_best_at, v_best_until
  from (select m.*, case when best_at is not null then best_until - best_at end as best_interval
        from match_info m where match_id = p_match) q;
  if not found then
    v_last_n := -2147483648;
    v_changes := 0;
    v_counts := '{}';
    v_leader := null;
    v_best_interval := null;
    v_best_planet := null;
    v_best_player := null;
    v_best_at := null;
    v_best_until := null;
  end if;

  if v_last is not null and exists (
    select 1 from jsonb_array_elements(p_events) e
    where (e->>'at')::timestamptz < v_last
       or ((e->>'at')::timestamptz = v_last and (e->>'n')::int <= v_last_n)) then
    perform refresh_match(p_match);
    return;
  end if;

  select max(at), max(n), min(at) filter (where kind = 'open'), max(at) filter (where kind = 'open')
    into v_last, v_last_n, v_open_first, v_open_last from ev where match_id = p_match;

  for v_e in
    select (e->>'kind') as kind, (e->>'planet')::int as planet,
           (e->>'player')::int as player, (e->>'from_player')::int as from_player,
           (e->>'at')::timestamptz as at, (e->>'n')::int as n
    from jsonb_array_elements(p_events) e
    order by (e->>'at')::timestamptz, (e->>'n')::int
  loop
    v_last := coalesce(v_last, v_e.at);
    if v_e.at > v_last then v_last := v_e.at; end if;
    v_last_n := greatest(v_last_n, v_e.n);
    if v_e.kind = 'open' then
      v_open_first := least(coalesce(v_open_first, v_e.at), v_e.at);
      v_open_last := greatest(coalesce(v_open_last, v_e.at), v_e.at);
    end if;

    if v_e.kind in ('start', 'capture') then
      select player, started_at into v_hold_player, v_hold_started
      from hold_state where match_id = p_match and planet = v_e.planet;
      if found then
        v_duration := v_e.at - v_hold_started;
        if v_best_at is null or v_duration > v_best_interval
           or (v_duration = v_best_interval and (v_e.planet < v_best_planet
               or (v_e.planet = v_best_planet and v_hold_started < v_best_at))) then
          v_best_interval := v_duration;
          v_best_planet := v_e.planet;
          v_best_player := v_hold_player;
          v_best_at := v_hold_started;
          v_best_until := v_e.at;
        end if;
      end if;
      insert into hold_state (match_id, planet, player, started_at) values (p_match, v_e.planet, v_e.player, v_e.at)
      on conflict (match_id, planet) do update set player = excluded.player, started_at = excluded.started_at;

      v_counts := jsonb_set(v_counts, array[v_e.player::text],
        to_jsonb(coalesce((v_counts->>v_e.player::text)::int, 0) + 1));
      if v_e.from_player is not null then
        v_counts := jsonb_set(v_counts, array[v_e.from_player::text],
          to_jsonb(coalesce((v_counts->>v_e.from_player::text)::int, 0) - 1));
      end if;
      select (x.k)::int into v_best
      from jsonb_each_text(v_counts) as x(k, v)
      order by (x.v)::int desc, ((x.k)::int = v_leader) desc nulls last, (x.k)::int
      limit 1;
      if v_leader is not null and v_best <> v_leader then
        v_changes := v_changes + 1;
      end if;
      v_leader := v_best;
    end if;
  end loop;

  -- Current holds extend to the new last event.  The old winner is also a
  -- candidate, so completed segments are never lost.
  select c.planet, c.player, c.at, c.until into v_candidate from (
    select h.planet, h.player, h.started_at as at, v_last as until
    from hold_state h where h.match_id = p_match
    union all
    select m.best_planet, m.best_player, m.best_at, m.best_until
    from match_info m where m.match_id = p_match and m.best_at is not null
  ) c order by c.until - c.at desc, c.planet, c.at limit 1;
  if found then
    v_best_planet := v_candidate.planet;
    v_best_player := v_candidate.player;
    v_best_at := v_candidate.at;
    v_best_until := v_candidate.until;
  end if;

  insert into match_info (match_id, open_first, open_last, last_at, last_n, lead_changes, lead_counts, lead_leader,
                          best_planet, best_player, best_at, best_until)
  values (p_match, v_open_first, v_open_last, v_last, v_last_n, v_changes, v_counts, v_leader,
          v_best_planet, v_best_player, v_best_at, v_best_until)
  on conflict (match_id) do update set
    open_first = excluded.open_first, open_last = excluded.open_last,
    last_at = excluded.last_at, last_n = excluded.last_n,
    lead_changes = excluded.lead_changes, lead_counts = excluded.lead_counts, lead_leader = excluded.lead_leader,
    best_planet = excluded.best_planet, best_player = excluded.best_player,
    best_at = excluded.best_at, best_until = excluded.best_until;
end $$;

create or replace function save(p_events jsonb) returns int language plpgsql as $$
declare
  v_count int;
  v_dummy int;
begin
  with inp as (
    select e, ord from jsonb_array_elements(p_events) with ordinality as x(e, ord)
  ), dedup as (
    select e, (e->>'match')::int as match_id, (e->>'n')::int as n,
           (e->>'at')::timestamptz as at,
           e->>'kind' as kind, (e->>'planet')::int as planet,
           (e->>'player')::int as player, (e->>'from')::int as from_player,
           (e->>'ships')::int as ships, (e->>'lost')::int as lost, ord
    from inp
  ), one as (
    select * from (select d.*, row_number() over (partition by match_id, n order by ord) rn from dedup d) q where rn = 1
  ), ins as (
    insert into ev (match_id, n, at, kind, planet, player, from_player, ships, lost)
    select match_id, n, at, kind, planet, player, from_player, ships, lost
    from one on conflict (match_id, n) do nothing returning match_id, n
  ), added as (
    select one.* from ins join one using (match_id, n)
  ), mp as (
    insert into match_player (player, match_id)
    select distinct player, match_id from added where kind = 'start' and player is not null
    on conflict (player, match_id) do nothing
  ), pb as (
    insert into player_bucket (match_id, player, bucket, captures, battles, sent, lost)
    select match_id, player, date_trunc('hour', at),
      count(*) filter (where kind = 'capture'), count(*) filter (where kind = 'battle'),
      coalesce(sum(ships) filter (where kind = 'send'), 0), coalesce(sum(lost), 0)
    from added where player is not null group by match_id, player, date_trunc('hour', at)
    on conflict (match_id, player, bucket) do update set
      captures = player_bucket.captures + excluded.captures,
      battles = player_bucket.battles + excluded.battles,
      sent = player_bucket.sent + excluded.sent,
      lost = player_bucket.lost + excluded.lost
  ), pl as (
    insert into planet_list (planet) select distinct planet from added where planet is not null
    on conflict (planet) do nothing
  ), rc as (
    insert into rival_capture (a, b, lower_took, upper_took)
    select least(player, from_player), greatest(player, from_player),
      count(*) filter (where player = least(player, from_player)),
      count(*) filter (where player = greatest(player, from_player))
    from added where kind = 'capture' and player is not null and from_player is not null
      and not exists (select 1 from struck s where s.match_id = added.match_id)
    group by least(player, from_player), greatest(player, from_player)
    on conflict (a, b) do update set
      lower_took = rival_capture.lower_took + excluded.lower_took,
      upper_took = rival_capture.upper_took + excluded.upper_took
  ), affected as (
    select distinct match_id from added
  ), base as (
    insert into replay_data (match_id, events, last_at, last_n)
    select match_id, '[]', max(at), max(n) from added group by match_id
    on conflict (match_id) do nothing returning match_id
  ), locked as (
    select r.match_id from replay_data r where r.match_id in (select match_id from affected) for update
  ), newbase as (
    select match_id from base
  ), locks as (
    select match_id from locked union all select match_id from newbase
  ), rd as (
    insert into replay_delta (match_id, n, data) select a.match_id, a.n, a.e from added a join locks l on l.match_id = a.match_id
  ), refreshed as (
    select refresh_added(affected.match_id, (select jsonb_agg(jsonb_build_object(
      'kind', a.kind, 'planet', a.planet, 'player', a.player, 'from_player', a.from_player,
      'at', a.at, 'n', a.n) order by a.at, a.n)
      from added a where a.match_id = affected.match_id and a.kind in ('start', 'capture'))) from affected
  )
  select (select count(*) from ins), (select count(*) from refreshed) into v_count, v_dummy;
  return v_count;
end $$;

create or replace function strike_match(p_match int, p_struck boolean) returns void language plpgsql as $$
begin
  if p_struck then
    insert into struck values (p_match) on conflict do nothing;
    if found then
      with c as (
        select least(player, from_player) as a, greatest(player, from_player) as b,
          count(*) filter (where player = least(player, from_player)) as lower_took,
          count(*) filter (where player = greatest(player, from_player)) as upper_took
        from ev where match_id = p_match and kind = 'capture' and player is not null and from_player is not null
        group by least(player, from_player), greatest(player, from_player)
      )
      update rival_capture r set
        lower_took = r.lower_took - c.lower_took, upper_took = r.upper_took - c.upper_took
      from c where r.a = c.a and r.b = c.b;
    end if;
  else
    delete from struck where match_id = p_match;
    if found then
      with c as (
        select least(player, from_player) as a, greatest(player, from_player) as b,
          count(*) filter (where player = least(player, from_player)) as lower_took,
          count(*) filter (where player = greatest(player, from_player)) as upper_took
        from ev where match_id = p_match and kind = 'capture' and player is not null and from_player is not null
        group by least(player, from_player), greatest(player, from_player)
      )
      insert into rival_capture (a, b, lower_took, upper_took) select * from c
      on conflict (a, b) do update set
        lower_took = rival_capture.lower_took + excluded.lower_took,
        upper_took = rival_capture.upper_took + excluded.upper_took;
    end if;
  end if;
end $$;

create or replace function map_at(p_match int, p_at timestamptz) returns jsonb language sql stable as $$
  select coalesce(jsonb_agg(jsonb_build_array(planet, player, ships) order by planet), '[]')
  from (
    select p.planet, x.player, x.ships
    from generate_series(0, 39) p(planet)
    cross join lateral (
      select planet, player, ships from ev
      where match_id = p_match and planet = p.planet and kind in ('start', 'capture') and at <= p_at
      order by at desc, n desc limit 1
    ) x
  ) q
  where q.planet is not null
    and not exists (select 1 from struck s where s.match_id = p_match)
$$;

create or replace function player_between(p_player int, p_from timestamptz, p_to timestamptz) returns jsonb language sql stable as $$
  with bounds as (
    select date_trunc('hour', p_from) as start_bucket, date_trunc('hour', p_to) as end_bucket
  ), b as (
    select sum(captures) as captures, sum(battles) as battles, sum(sent) as sent, sum(lost) as lost
    from player_bucket b
    where b.player = p_player and b.bucket >= (select start_bucket + interval '1 hour' from bounds)
      and b.bucket < (select end_bucket from bounds)
      and not exists (select 1 from struck s where s.match_id = b.match_id)
  ), r as (
    select kind, ships, lost from ev e
    where e.player = p_player and e.at >= p_from and e.at < p_to
      and e.at < (select start_bucket + interval '1 hour' from bounds)
      and not exists (select 1 from struck s where s.match_id = e.match_id)
    union all
    select kind, ships, lost from ev e
    where e.player = p_player and e.at >= p_from and e.at < p_to
      and e.at >= (select end_bucket from bounds)
      and (select end_bucket > start_bucket from bounds)
      and not exists (select 1 from struck s where s.match_id = e.match_id)
  )
  select jsonb_build_object('captures', coalesce(sum(captures), 0),
    'battles', coalesce(sum(battles), 0), 'sent', coalesce(sum(sent), 0), 'lost', coalesce(sum(lost), 0))
  from (select captures, battles, sent, lost from b
    union all select count(*) filter (where kind = 'capture'), count(*) filter (where kind = 'battle'),
      coalesce(sum(ships) filter (where kind = 'send'), 0), coalesce(sum(lost), 0) from r) u
$$;

create or replace function ranking(p_from timestamptz, p_to timestamptz, p_n int) returns jsonb language sql stable as $$
  with bounds as (
    select date_trunc('hour', p_from) as start_bucket, date_trunc('hour', p_to) as end_bucket
  ), b as (
    select player, sum(captures) as c from player_bucket b
    where b.bucket >= (select start_bucket + interval '1 hour' from bounds)
      and b.bucket < (select end_bucket from bounds) and captures > 0
      and not exists (select 1 from struck s where s.match_id = b.match_id)
    group by player
  ), r as (
    select player, count(*) as c from ev e
    where kind = 'capture' and at >= p_from and at < p_to
      and at < (select start_bucket + interval '1 hour' from bounds)
      and not exists (select 1 from struck s where s.match_id = e.match_id)
    group by player
    union all
    select player, count(*) as c from ev e
    where kind = 'capture' and at >= p_from and at < p_to
      and at >= (select end_bucket from bounds)
      and (select end_bucket > start_bucket from bounds)
      and not exists (select 1 from struck s where s.match_id = e.match_id)
    group by player
  ), u as (
    select player, c from b union all select player, c from r
  )
  select coalesce(jsonb_agg(jsonb_build_array(player, c) order by c desc, player), '[]') from (
    select player, sum(c) as c from u group by player order by sum(c) desc, player limit p_n
  ) x
$$;

create or replace function rivals(p_a int, p_b int) returns jsonb language sql stable as $$
  select jsonb_build_object(
    'matches', (select count(*) from (
      select a.match_id from match_player a
      where a.player = p_a and not exists (select 1 from struck s where s.match_id = a.match_id)
      intersect select b.match_id from match_player b
      where b.player = p_b and not exists (select 1 from struck s where s.match_id = b.match_id)
    ) x),
    'a_took', coalesce((select case when p_a = p_b then r.lower_took
      when p_a < p_b then r.lower_took else r.upper_took end from rival_capture r
      where r.a = least(p_a, p_b) and r.b = greatest(p_a, p_b)), 0),
    'b_took', coalesce((select case when p_a = p_b then r.lower_took
      when p_a < p_b then r.upper_took else r.lower_took end from rival_capture r
      where r.a = least(p_a, p_b) and r.b = greatest(p_a, p_b)), 0)
  )
$$;

create or replace function longest_hold(p_from timestamptz, p_to timestamptz) returns jsonb language sql stable as $$
  select jsonb_build_object('match', match_id, 'planet', best_planet, 'player', best_player,
    'ms', (extract(epoch from best_until - best_at) * 1000)::bigint)
  from match_info
  where open_last >= p_from and open_first < p_to
    and not exists (select 1 from struck s where s.match_id = match_info.match_id)
  order by best_until - best_at desc, match_id, best_planet, best_at
  limit 1
$$;

create or replace function lead_changes(p_from timestamptz, p_to timestamptz, p_n int) returns jsonb language sql stable as $$
  select coalesce(jsonb_agg(jsonb_build_array(match_id, lead_changes) order by lead_changes desc, match_id), '[]')
  from (
    select match_id, lead_changes from match_info
    where open_last >= p_from and open_first < p_to
      and not exists (select 1 from struck s where s.match_id = match_info.match_id)
    order by lead_changes desc, match_id limit p_n
  ) x
$$;

create or replace function replay(p_match int) returns jsonb language plpgsql volatile as $$
declare
  v_events jsonb;
  v_last timestamptz;
  v_n int;
begin
  if exists (select 1 from struck s where s.match_id = p_match) then return '[]'::jsonb; end if;
  select r.events, r.last_at, r.last_n into v_events, v_last, v_n
  from replay_data r where r.match_id = p_match for update;
  if not found then return '[]'::jsonb; end if;
  if exists (select 1 from replay_delta d where d.match_id = p_match) then
    select jsonb_agg(x order by (x->>'at')::timestamptz, (x->>'n')::int),
      max((x->>'at')::timestamptz), max((x->>'n')::int)
    into v_events, v_last, v_n
    from (select jsonb_array_elements(v_events) as x
      union all select data as x from replay_delta d where d.match_id = p_match) z;
    update replay_data set events = v_events, last_at = v_last, last_n = v_n where match_id = p_match;
    delete from replay_delta where match_id = p_match;
  end if;
  return v_events;
end $$;

-- Initial load.
insert into ev (match_id, n, at, kind, planet, player, from_player, ships, lost)
select (data->>'match')::int, (data->>'n')::int, (data->>'at')::timestamptz, data->>'kind',
  (data->>'planet')::int, (data->>'player')::int, (data->>'from')::int, (data->>'ships')::int,
  (data->>'lost')::int
from history;

insert into replay_data (match_id, events, last_at, last_n)
select match_id, jsonb_agg(data order by (data->>'at')::timestamptz, n),
  max((data->>'at')::timestamptz), max(n)
from history group by match_id;

insert into match_player (player, match_id)
select distinct (data->>'player')::int, match_id from history where data->>'kind' = 'start' and data ? 'player';

insert into player_bucket (match_id, player, bucket, captures, battles, sent, lost)
select match_id, (data->>'player')::int, date_trunc('hour', (data->>'at')::timestamptz),
  count(*) filter (where data->>'kind' = 'capture'), count(*) filter (where data->>'kind' = 'battle'),
  coalesce(sum((data->>'ships')::int) filter (where data->>'kind' = 'send'), 0),
  coalesce(sum((data->>'lost')::int), 0)
from history where data ? 'player' group by match_id, (data->>'player')::int, date_trunc('hour', (data->>'at')::timestamptz);

insert into planet_list (planet) select distinct (data->>'planet')::int from history where data ? 'planet';

insert into rival_capture (a, b, lower_took, upper_took)
select least((data->>'player')::int, (data->>'from')::int),
  greatest((data->>'player')::int, (data->>'from')::int),
  count(*) filter (where (data->>'player')::int = least((data->>'player')::int, (data->>'from')::int)),
  count(*) filter (where (data->>'player')::int = greatest((data->>'player')::int, (data->>'from')::int))
from history where data->>'kind' = 'capture' and data ? 'player' and data ? 'from'
  and match_id not in (select match_id from old_struck)
group by least((data->>'player')::int, (data->>'from')::int), greatest((data->>'player')::int, (data->>'from')::int);

insert into match_info (match_id) select distinct match_id from history;

-- Refreshing in batches keeps the migration within its time budget while still
-- using exactly the same code path as subsequent reports.
do $$
declare r record;
begin
  for r in select match_id from match_info order by match_id loop
    perform refresh_match(r.match_id);
  end loop;
end $$;

drop table history;
drop table old_struck;
