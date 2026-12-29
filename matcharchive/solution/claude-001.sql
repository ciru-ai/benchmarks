-- One cleverer way. Finished matches are packed into one compressed document each; everything that is asked often is kept ready in small tables.
-- Struck matches keep their rows, but are taken out of all sums, and put back when they are allowed again.
drop view events;
create table m (id int primary key, opened timestamptz, last_at timestamptz, last_n int, done boolean not null default false, struck boolean not null default false, stale boolean not null default true,
  hold_ms bigint, hold_planet int, hold_player int, hold_at timestamptz, changes int) with (fillfactor=70);
create table fresh (match_id int, n int, at timestamptz, data jsonb, primary key (match_id, n));           -- events of matches that are still running
create table packed (match_id int primary key, seen int[] not null, body jsonb not null);                    -- finished matches: all events in order
create table own (match_id int, planet smallint, at timestamptz, n int, player int, ships int, from_player int); -- who took what, and when
create table act (player int, at timestamptz, match_id int, n int, kind "char", ships int, lost int);        -- what each player did
create table per_day (player int, day date, captures int, battles int, sent bigint, lost bigint, primary key (player, day)) with (fillfactor=80);
create table pair (a int, b int, matches int not null default 0, a_took int not null default 0, primary key (a, b)) with (fillfactor=80);   -- both directions

insert into m (id, opened, last_at, done, struck)
  select match_id, min((data->>'at')::timestamptz) filter (where data->>'kind'='open'), max((data->>'at')::timestamptz), bool_or(data->>'kind'='end'), match_id in (select match_id from struck) from history group by match_id;
insert into own select match_id, (data->>'planet')::smallint, (data->>'at')::timestamptz, n, (data->>'player')::int, (data->>'ships')::int, (data->>'from')::int from history where data->>'kind' in ('start','capture') order by 1,2,3,4;
insert into act select (data->>'player')::int, (data->>'at')::timestamptz, match_id, n, case data->>'kind' when 'capture' then 'c' when 'battle' then 'b' when 'send' then 's' end, (data->>'ships')::int, (data->>'lost')::int
  from history where data->>'kind' in ('capture','battle','send') order by 1,2;
insert into packed select match_id, array_agg(n order by n), jsonb_agg(data order by (data->>'at')::timestamptz, n) from history h where exists (select from m where id=match_id and done) group by match_id;
insert into fresh select match_id, n, (data->>'at')::timestamptz, data from history h where exists (select from m where id=match_id and not done);
drop table history;
create index own_planet on own (match_id, planet, at desc, n desc);
create index act_player on act (player, at);
create index act_cap on act (at) include (player) where kind='c';
create index m_opened on m (opened);

-- the sums, for one match or for all; sign -1 takes a match out again
create function tally(p_match int, p_sign int) returns void language plpgsql as $$
begin
  insert into per_day as d select player, (at at time zone 'UTC')::date, p_sign*count(*) filter (where kind='c'), p_sign*count(*) filter (where kind='b'), p_sign*coalesce(sum(ships) filter (where kind='s'),0), p_sign*coalesce(sum(lost),0)
    from act a join (select distinct player p from own where match_id=p_match) x on a.player=x.p join m on m.id=p_match and a.at>=m.opened and a.at<=m.last_at where a.match_id=p_match group by 1,2
    on conflict (player, day) do update set captures=d.captures+excluded.captures, battles=d.battles+excluded.battles, sent=d.sent+excluded.sent, lost=d.lost+excluded.lost;
  insert into pair as d select x.player, y.player, p_sign, p_sign*(select count(*) from own o where o.match_id=p_match and o.player=x.player and o.from_player=y.player)
    from (select distinct player from own where match_id=p_match) x cross join (select distinct player from own where match_id=p_match) y where x.player<>y.player
    on conflict (a, b) do update set matches=d.matches+excluded.matches, a_took=d.a_took+excluded.a_took;
end $$;
insert into per_day select player, (at at time zone 'UTC')::date, count(*) filter (where kind='c'), count(*) filter (where kind='b'), coalesce(sum(ships) filter (where kind='s'),0), coalesce(sum(lost),0) from act where match_id not in (select match_id from struck) group by 1,2;
insert into pair with q as (select distinct match_id, player from own where match_id not in (select match_id from struck)),
  t as (select player a, from_player b, count(*) c from own where from_player is not null and match_id not in (select match_id from struck) group by 1,2)
  select z.a, z.b, z.c, coalesce(t.c, 0) from (select x.player a, y.player b, count(*) c from q x join q y on x.match_id=y.match_id and x.player<>y.player group by 1,2) z left join t using (a, b);
create index per_day_day on per_day (day) include (player, captures);

-- the longest hold and the lead changes of a match, worked out when somebody asks for a match that has changed
create function refresh(p_match int) returns void language plpgsql as $$
declare e record; lead_ int; best int; c int := 0; ps int[]; cnt int[]; i int; j int; h record;
begin
  select array_agg(player order by player) into ps from (select distinct player from own where match_id=p_match) x; cnt := array_fill(0, array[coalesce(array_length(ps,1),0)]);
  for e in select player, from_player from own where match_id=p_match order by at, n loop
    i := array_position(ps, e.player); cnt[i] := cnt[i]+1; if e.from_player is not null then j := array_position(ps, e.from_player); cnt[j] := cnt[j]-1; end if;
    best := lead_; for k in 1..array_length(ps,1) loop if best is null or cnt[k] > cnt[best] then best := k; end if; end loop;
    if lead_ is not null and best <> lead_ then
      -- more than one may have overtaken the old leader: the lowest number wins
      c := c+1; end if;
    lead_ := best;
  end loop;
  select planet, player, at, (extract(epoch from until-at)*1000)::bigint ms into h from (select planet, player, at, n, coalesce(lead(at) over (partition by planet order by at, n), (select last_at from m where id=p_match)) until from own where match_id=p_match) x order by until-at desc, planet, at limit 1;
  update m set changes=c, hold_ms=h.ms, hold_planet=h.planet, hold_player=h.player, hold_at=h.at, stale=false where id=p_match;
end $$;
select refresh(id) from m;

create or replace function save(p_events jsonb) returns int language plpgsql as $$
declare c int; x record; new jsonb;
begin
  c := 0;
  for x in select (e->>'match')::int id, jsonb_agg(distinct e) es, array_agg(distinct (e->>'n')::int) ns, min((e->>'at')::timestamptz) filter (where e->>'kind'='open') opened, max((e->>'at')::timestamptz) last_at, bool_or(e->>'kind'='end') done from jsonb_array_elements(p_events) e group by 1 loop
    declare w m; known int[]; begin
      select * into w from m where id=x.id for update;
      if not found then insert into m (id, opened, last_at) values (x.id, x.opened, x.last_at) returning * into w; end if;
      if w.done then select seen into known from packed where match_id=x.id; else select array_agg(n) into known from fresh where match_id=x.id and n=any(x.ns); end if;
      select jsonb_agg(e) into new from jsonb_array_elements(x.es) e where known is null or not (e->>'n')::int = any(known);
      if new is null then continue; end if; c := c + jsonb_array_length(new);
      insert into own select x.id, (e->>'planet')::smallint, (e->>'at')::timestamptz, (e->>'n')::int, (e->>'player')::int, (e->>'ships')::int, (e->>'from')::int from jsonb_array_elements(new) e where e->>'kind' in ('start','capture');
      insert into act select (e->>'player')::int, (e->>'at')::timestamptz, x.id, (e->>'n')::int, case e->>'kind' when 'capture' then 'c' when 'battle' then 'b' else 's' end::"char", (e->>'ships')::int, (e->>'lost')::int from jsonb_array_elements(new) e where e->>'kind' in ('capture','battle','send');
      if w.done then
        update packed set seen = seen || (select array_agg((e->>'n')::int) from jsonb_array_elements(new) e), body = (select jsonb_agg(e order by (e->>'at')::timestamptz, (e->>'n')::int) from (select e from jsonb_array_elements(body) e union all select e from jsonb_array_elements(new) e) y) where match_id=x.id;
      else
        insert into fresh select x.id, (e->>'n')::int, (e->>'at')::timestamptz, e from jsonb_array_elements(new) e;
        if x.done then insert into packed select match_id, array_agg(n), jsonb_agg(data order by at, n) from fresh where match_id=x.id group by 1; delete from fresh where match_id=x.id; end if;
      end if;
      update m set opened=coalesce(opened, x.opened), last_at=greatest(last_at, x.last_at), done=done or x.done, stale=true where id=x.id;
      if not w.struck then
        insert into per_day as d select (e->>'player')::int, ((e->>'at')::timestamptz at time zone 'UTC')::date, count(*) filter (where e->>'kind'='capture'), count(*) filter (where e->>'kind'='battle'), coalesce(sum((e->>'ships')::int) filter (where e->>'kind'='send'),0), coalesce(sum((e->>'lost')::int),0)
          from jsonb_array_elements(new) e where e->>'kind' in ('capture','battle','send') group by 1,2 on conflict (player, day) do update set captures=d.captures+excluded.captures, battles=d.battles+excluded.battles, sent=d.sent+excluded.sent, lost=d.lost+excluded.lost;
        insert into pair as d select (e->>'player')::int, (e->>'from')::int, 0, count(*) from jsonb_array_elements(new) e where e->>'kind'='capture' and e->>'from' is not null group by 1,2 on conflict (a, b) do update set a_took=d.a_took+excluded.a_took;
        insert into pair as d select s.p, o.player, 1, 0 from (select (e->>'player')::int p from jsonb_array_elements(new) e where e->>'kind'='start') s join (select distinct player from own where match_id=x.id) o on o.player<>s.p on conflict (a, b) do update set matches=d.matches+1;
        insert into pair as d select o.player, s.p, 1, 0 from (select (e->>'player')::int p from jsonb_array_elements(new) e where e->>'kind'='start') s join (select distinct player from own where match_id=x.id) o on o.player<>s.p
          where o.player not in (select (e->>'player')::int from jsonb_array_elements(new) e where e->>'kind'='start') on conflict (a, b) do update set matches=d.matches+1;
      end if;
    end;
  end loop;
  return c;
end $$;

create or replace function strike_match(p_match int, p_struck boolean) returns void language plpgsql as $$
declare was boolean;
begin
  insert into m (id) values (p_match) on conflict do nothing; select struck into was from m where id=p_match for update; if was = p_struck then return; end if;
  if p_struck then insert into struck values (p_match) on conflict do nothing; else delete from struck where match_id=p_match; end if;
  update m set struck=p_struck where id=p_match; perform tally(p_match, case when p_struck then -1 else 1 end);
end $$;

create or replace function map_at(p_match int, p_at timestamptz) returns jsonb language sql stable as $$
  select coalesce(jsonb_agg(jsonb_build_array(p, o.player, o.ships) order by p), '[]') from generate_series(0, 39) p cross join lateral
    (select player, ships from own where match_id=p_match and planet=p::smallint and at<=p_at order by at desc, n desc limit 1) o where not exists (select from struck where match_id=p_match)
$$;
create or replace function player_between(p_player int, p_from timestamptz, p_to timestamptz) returns jsonb language plpgsql stable as $$
declare d1 date := (p_from at time zone 'UTC')::date + 1; d2 date := (p_to at time zone 'UTC')::date; r record;
begin
  if d1 >= d2 then select count(*) filter (where kind='c') c, count(*) filter (where kind='b') b, coalesce(sum(ships) filter (where kind='s'),0)::bigint s, coalesce(sum(lost),0)::bigint l into r from act a where player=p_player and at>=p_from and at<p_to and not exists (select from struck x where x.match_id=a.match_id);
  else select coalesce(sum(c),0)::bigint c, coalesce(sum(b),0)::bigint b, coalesce(sum(s),0)::bigint s, coalesce(sum(l),0)::bigint l into r from (
      select sum(captures) c, sum(battles) b, sum(sent) s, sum(lost) l from per_day where player=p_player and day>=d1 and day<d2
      union all select count(*) filter (where kind='c'), count(*) filter (where kind='b'), sum(ships) filter (where kind='s'), sum(lost) from act a where player=p_player and (at>=p_from and at<(d1::timestamp at time zone 'UTC') or at>=(d2::timestamp at time zone 'UTC') and at<p_to) and not exists (select from struck x where x.match_id=a.match_id)) x; end if;
  return jsonb_build_object('captures', r.c, 'battles', r.b, 'sent', r.s, 'lost', r.l);
end $$;
create or replace function ranking(p_from timestamptz, p_to timestamptz, p_n int) returns jsonb language plpgsql stable as $$
declare d1 date := (p_from at time zone 'UTC')::date + 1; d2 date := (p_to at time zone 'UTC')::date; t1 timestamptz := least(d1::timestamp at time zone 'UTC', p_to); t2 timestamptz := greatest(d2::timestamp at time zone 'UTC', t1);
begin
  return (select coalesce(jsonb_agg(jsonb_build_array(player, c) order by c desc, player), '[]') from (select player, sum(c)::bigint c from (
    select player, captures c from per_day where day>=d1 and day<d2
    union all select player, 1 from act a where kind='c' and at>=p_from and at<t1 and not exists (select from struck x where x.match_id=a.match_id)
    union all select player, 1 from act a where kind='c' and at>=t2 and at<p_to and not exists (select from struck x where x.match_id=a.match_id)) x group by player having sum(c)>0 order by 2 desc, player limit p_n) y);
end $$;
create or replace function rivals(p_a int, p_b int) returns jsonb language sql stable as $$
  select jsonb_build_object('matches', coalesce((select matches from pair where a=p_a and b=p_b), 0), 'a_took', coalesce((select a_took from pair where a=p_a and b=p_b), 0), 'b_took', coalesce((select a_took from pair where a=p_b and b=p_a), 0))
$$;
create or replace function longest_hold(p_from timestamptz, p_to timestamptz) returns jsonb language plpgsql as $$
begin
  perform refresh(id) from m where opened>=p_from and opened<p_to and stale;
  return (select jsonb_build_object('match', id, 'planet', hold_planet, 'player', hold_player, 'ms', hold_ms) from m where opened>=p_from and opened<p_to and not struck order by hold_ms desc, id limit 1);
end $$;
create or replace function lead_changes(p_from timestamptz, p_to timestamptz, p_n int) returns jsonb language plpgsql as $$
begin
  perform refresh(id) from m where opened>=p_from and opened<p_to and stale;
  return (select coalesce(jsonb_agg(jsonb_build_array(id, changes) order by changes desc, id), '[]') from (select id, changes from m where opened>=p_from and opened<p_to and not struck order by changes desc, id limit p_n) x);
end $$;
create or replace function replay(p_match int) returns jsonb language plpgsql stable as $$
declare r jsonb;
begin
  if exists (select from struck where match_id=p_match) then return '[]'; end if;
  select body into r from packed where match_id=p_match; if found then return r; end if;
  return (select coalesce(jsonb_agg(data order by at, n), '[]') from fresh where match_id=p_match);
end $$;
