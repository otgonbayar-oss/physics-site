-- Физик танхим: хэрэглэгч, үүрэг, ахиц, агуулгын хүснэгтүүд.
-- Supabase → SQL Editor дотор бүхэлд нь хуулж тавиад Run дарна.
-- Дахин ажиллуулахад аюулгүй (байгаа өгөгдлийг устгахгүй).
--
-- Үүрэг: admin, teacher, student. Хамгийн эхэнд бүртгүүлсэн хүн админ болно.

-- ---------- Хэрэглэгчийн мэдээлэл ----------
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text not null,
  full_name text not null default '',
  role text not null default 'student' check (role in ('admin', 'teacher', 'student')),
  created_at timestamptz not null default now()
);

-- Нэвтэрсэн хүний үүрэг. Бодлогууд (policy) үүгээр эрхийг шалгана.
create or replace function public.my_role() returns text
language sql stable security definer set search_path = public as $$
  select role from public.profiles where id = auth.uid()
$$;

-- Шинэ хүн бүртгүүлэхэд profile үүсгэнэ. Админ байхгүй бол эхний хүн админ болно.
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email, full_name, role)
  values (
    new.id,
    coalesce(new.email, ''),
    left(coalesce(new.raw_user_meta_data ->> 'full_name', ''), 120),
    case when exists (select 1 from public.profiles where role = 'admin') then 'student' else 'admin' end
  )
  on conflict (id) do nothing;
  return new;
end $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- Үүргийг зөвхөн админ өөрчилнө. Сүүлчийн админыг бууруулахгүй.
create or replace function public.guard_profile() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if new.id <> old.id or new.email <> old.email or new.created_at <> old.created_at then
    raise exception 'This field cannot be changed';
  end if;
  if new.role <> old.role then
    if auth.uid() is not null and coalesce(public.my_role(), '') <> 'admin' then
      raise exception 'Only an admin can change roles';
    end if;
    if old.role = 'admin' and (select count(*) from public.profiles where role = 'admin') <= 1 then
      raise exception 'The last admin cannot be changed';
    end if;
  end if;
  new.full_name := left(new.full_name, 120);
  return new;
end $$;

drop trigger if exists guard_profile on public.profiles;
create trigger guard_profile before update on public.profiles
  for each row execute function public.guard_profile();

-- Админ хэрэглэгчийг бүр мөсөн хасна (ахиц, оноо нь хамт устна).
create or replace function public.admin_delete_user(target uuid) returns void
language plpgsql security definer set search_path = public as $$
begin
  if coalesce(public.my_role(), '') <> 'admin' then
    raise exception 'Only an admin can remove users';
  end if;
  if target = auth.uid() then
    raise exception 'You cannot remove yourself';
  end if;
  delete from auth.users where id = target;
end $$;

-- ---------- Сурагчийн ахиц ----------
create table if not exists public.lesson_views (
  user_id uuid not null default auth.uid() references public.profiles (id) on delete cascade,
  unit text not null check (char_length(unit) <= 8),
  lesson int not null check (lesson between 0 and 99),
  created_at timestamptz not null default now(),
  primary key (user_id, unit, lesson)
);

create table if not exists public.quiz_attempts (
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid() references public.profiles (id) on delete cascade,
  unit text not null check (char_length(unit) <= 8),
  q_key text not null check (char_length(q_key) <= 60),
  correct boolean not null,
  created_at timestamptz not null default now()
);
create index if not exists quiz_attempts_user on public.quiz_attempts (user_id, unit);

-- ---------- Багшийн нэмсэн агуулга ----------
create table if not exists public.questions (
  id uuid primary key default gen_random_uuid(),
  unit text not null check (char_length(unit) <= 8),
  tag_mn text not null default '', tag_en text not null default '',
  q_mn text not null check (char_length(q_mn) between 1 and 2000),
  q_en text not null default '',
  options jsonb not null check (jsonb_typeof(options) = 'array' and jsonb_array_length(options) = 4),
  right_index int not null check (right_index between 0 and 3),
  ex_mn text not null default '', ex_en text not null default '',
  created_by uuid default auth.uid() references public.profiles (id) on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists public.lesson_overrides (
  unit text not null check (char_length(unit) <= 8),
  lesson int not null check (lesson between 0 and 99),
  title_mn text not null default '', title_en text not null default '',
  intro_mn text not null default '', intro_en text not null default '',
  updated_by uuid default auth.uid() references public.profiles (id) on delete set null,
  updated_at timestamptz not null default now(),
  primary key (unit, lesson)
);

-- ---------- Тайлан ----------
-- Багшийн самбар: хэрэглэгч бүрийн нийт дүн (бүлгээр шүүж болно).
create or replace function public.class_summary(p_unit text default null)
returns table (id uuid, full_name text, email text, role text, lessons_done bigint,
               attempts bigint, correct bigint, last_active timestamptz)
language plpgsql stable security definer set search_path = public as $$
begin
  if coalesce(public.my_role(), '') not in ('teacher', 'admin') then
    raise exception 'Only teachers can see class results';
  end if;
  return query
    select p.id, p.full_name, p.email, p.role,
      (select count(*) from public.lesson_views v where v.user_id = p.id and (p_unit is null or v.unit = p_unit)),
      (select count(*) from public.quiz_attempts a where a.user_id = p.id and (p_unit is null or a.unit = p_unit)),
      (select count(*) from public.quiz_attempts a where a.user_id = p.id and a.correct and (p_unit is null or a.unit = p_unit)),
      greatest(
        (select max(v.created_at) from public.lesson_views v where v.user_id = p.id),
        (select max(a.created_at) from public.quiz_attempts a where a.user_id = p.id))
    from public.profiles p
    order by p.full_name, p.email;
end $$;

-- Сурагчийн өөрийн оноо, бүлгээр.
create or replace function public.my_quiz_summary()
returns table (unit text, attempts bigint, correct bigint)
language sql stable security invoker set search_path = public as $$
  select a.unit, count(*), count(*) filter (where a.correct)
  from public.quiz_attempts a where a.user_id = auth.uid()
  group by a.unit order by a.unit
$$;

-- ---------- Эрх (Row Level Security) ----------
alter table public.profiles enable row level security;
alter table public.lesson_views enable row level security;
alter table public.quiz_attempts enable row level security;
alter table public.questions enable row level security;
alter table public.lesson_overrides enable row level security;

grant usage on schema public to anon, authenticated;
grant select, update on public.profiles to authenticated;
grant select, insert, delete on public.lesson_views to authenticated;
grant select, insert on public.quiz_attempts to authenticated;
grant select on public.questions, public.lesson_overrides to anon, authenticated;
grant insert, update, delete on public.questions, public.lesson_overrides to authenticated;

revoke all on function public.admin_delete_user(uuid), public.class_summary(text),
  public.my_quiz_summary(), public.my_role() from public, anon;
grant execute on function public.admin_delete_user(uuid), public.class_summary(text),
  public.my_quiz_summary(), public.my_role() to authenticated;
revoke all on function public.handle_new_user(), public.guard_profile() from public, anon, authenticated;

drop policy if exists profiles_read on public.profiles;
create policy profiles_read on public.profiles for select to authenticated
  using (id = auth.uid() or public.my_role() in ('teacher', 'admin'));
drop policy if exists profiles_update on public.profiles;
create policy profiles_update on public.profiles for update to authenticated
  using (id = auth.uid() or public.my_role() = 'admin')
  with check (id = auth.uid() or public.my_role() = 'admin');

drop policy if exists views_read on public.lesson_views;
create policy views_read on public.lesson_views for select to authenticated
  using (user_id = auth.uid() or public.my_role() in ('teacher', 'admin'));
drop policy if exists views_insert on public.lesson_views;
create policy views_insert on public.lesson_views for insert to authenticated
  with check (user_id = auth.uid());
drop policy if exists views_delete on public.lesson_views;
create policy views_delete on public.lesson_views for delete to authenticated
  using (user_id = auth.uid());

drop policy if exists attempts_read on public.quiz_attempts;
create policy attempts_read on public.quiz_attempts for select to authenticated
  using (user_id = auth.uid() or public.my_role() in ('teacher', 'admin'));
drop policy if exists attempts_insert on public.quiz_attempts;
create policy attempts_insert on public.quiz_attempts for insert to authenticated
  with check (user_id = auth.uid());

drop policy if exists questions_read on public.questions;
create policy questions_read on public.questions for select to anon, authenticated using (true);
drop policy if exists questions_write on public.questions;
create policy questions_write on public.questions for all to authenticated
  using (public.my_role() in ('teacher', 'admin'))
  with check (public.my_role() in ('teacher', 'admin'));

drop policy if exists overrides_read on public.lesson_overrides;
create policy overrides_read on public.lesson_overrides for select to anon, authenticated using (true);
drop policy if exists overrides_write on public.lesson_overrides;
create policy overrides_write on public.lesson_overrides for all to authenticated
  using (public.my_role() in ('teacher', 'admin'))
  with check (public.my_role() in ('teacher', 'admin'));
