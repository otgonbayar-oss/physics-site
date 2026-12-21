-- Физик танхим: админы оруулсан бичлэг, презентацыг хадгалах.
-- setup.sql-ийн ДАРАА Supabase → SQL Editor дотор бүхэлд нь хуулж тавиад Run дарна.
-- Дахин ажиллуулахад аюулгүй.

-- Файлууд хадгалагдах сав. Хүн бүр үзэж болно, файл бүр 50 MB хүртэл.
insert into storage.buckets (id, name, public, file_size_limit)
values ('lesson-media', 'lesson-media', true, 52428800)
on conflict (id) do update set public = true, file_size_limit = 52428800;

-- Аль хичээлд ямар файл хамаарахыг заана. kind: video (бичлэг/зураг) эсвэл slides (презентац).
create table if not exists public.lesson_media (
  unit text not null check (char_length(unit) <= 8),
  lesson int not null check (lesson between 0 and 99),
  kind text not null check (kind in ('video', 'slides')),
  path text not null check (char_length(path) <= 200),
  name text not null default '' check (char_length(name) <= 200),
  mime text not null default '' check (char_length(mime) <= 100),
  uploaded_by uuid default auth.uid() references public.profiles (id) on delete set null,
  created_at timestamptz not null default now(),
  primary key (unit, lesson, kind)
);

alter table public.lesson_media enable row level security;
grant select on public.lesson_media to anon, authenticated;
grant insert, update, delete on public.lesson_media to authenticated;

drop policy if exists media_read on public.lesson_media;
create policy media_read on public.lesson_media for select to anon, authenticated using (true);
drop policy if exists media_write on public.lesson_media;
create policy media_write on public.lesson_media for all to authenticated
  using (public.my_role() = 'admin') with check (public.my_role() = 'admin');

-- Файл оруулах, солих, устгах эрх зөвхөн админд.
drop policy if exists lesson_media_read on storage.objects;
create policy lesson_media_read on storage.objects for select to anon, authenticated
  using (bucket_id = 'lesson-media');
drop policy if exists lesson_media_insert on storage.objects;
create policy lesson_media_insert on storage.objects for insert to authenticated
  with check (bucket_id = 'lesson-media' and public.my_role() = 'admin');
drop policy if exists lesson_media_update on storage.objects;
create policy lesson_media_update on storage.objects for update to authenticated
  using (bucket_id = 'lesson-media' and public.my_role() = 'admin')
  with check (bucket_id = 'lesson-media' and public.my_role() = 'admin');
drop policy if exists lesson_media_delete on storage.objects;
create policy lesson_media_delete on storage.objects for delete to authenticated
  using (bucket_id = 'lesson-media' and public.my_role() = 'admin');
