-- ألقاب المواسم: الجايزة بقت لقب دايم مش هدية.
--
-- النقط بتصفّر كل موسم، واللقب بيفضل جنب اسم الولد على اللوحة
-- طول السنة. أوائل العشرة بس بياخدوا ألقاب.

create table if not exists season_titles (
  id bigserial primary key,
  season_id bigint not null references seasons (id) on delete cascade,
  student_id bigint not null references students (id) on delete cascade,
  rank int not null,
  title text not null,
  emoji text not null,
  season_xp int not null,
  awarded_at timestamptz not null default now(),
  -- لقب واحد لكل ولد في الموسم، ومركز واحد لكل لقب
  unique (season_id, student_id),
  unique (season_id, rank)
);

alter table season_titles enable row level security;

-- الألقاب بتتعرض على اللوحة العامة، فالزائر بيقراها
drop policy if exists "season_titles read" on season_titles;
create policy "season_titles read" on season_titles
  for select to authenticated, anon using (true);

drop policy if exists "season_titles servants" on season_titles;
create policy "season_titles servants" on season_titles
  for all to authenticated using (true) with check (true);

-- إقفال الموسم: بيثبّت الترتيب ويوزّع الألقاب مرة واحدة بس.
create or replace function close_season(p_season bigint, p_top int default 10)
returns table (rank int, student_id bigint, full_name text, title text, emoji text, season_xp int)
language plpgsql security definer set search_path = public as $$
declare
  s seasons%rowtype;
begin
  select * into s from seasons where id = p_season for update;
  if not found then raise exception 'الموسم ده مش موجود'; end if;

  if exists (select 1 from season_titles where season_id = p_season) then
    raise exception 'الموسم ده اتقفل خلاص وألقابه اتوزّعت';
  end if;

  insert into season_titles (season_id, student_id, rank, title, emoji, season_xp)
  select p_season, t.id, t.r,
         case t.r
           when 1 then 'أسطورة ' || s.name
           when 2 then 'قائد ' || s.name
           when 3 then 'حارس ' || s.name
           else 'من أوائل ' || s.name
         end,
         case t.r when 1 then '👑' when 2 then '⚔️' when 3 then '🛡️' else '🎖️' end,
         t.xp
  from (
    select st.id, coalesce(sum(l.xp), 0)::int xp,
           row_number() over (
             order by coalesce(sum(l.xp), 0) desc, coalesce(sa.nickname, st.full_name)
           )::int r
    from students st
    left join student_accounts sa on sa.student_id = st.id
    left join xp_ledger l on l.student_id = st.id and l.season_id = p_season
    where st.is_active
    group by st.id, sa.nickname, st.full_name
    having coalesce(sum(l.xp), 0) > 0
  ) t
  where t.r <= p_top;

  return query
    select ti.rank, ti.student_id, st.full_name, ti.title, ti.emoji, ti.season_xp
    from season_titles ti join students st on st.id = ti.student_id
    where ti.season_id = p_season order by ti.rank;
end;
$$;
