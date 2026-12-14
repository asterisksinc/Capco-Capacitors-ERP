create table if not exists public.career_applications (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  phone text,
  position text not null default 'General application',
  message text,
  resume_name text,
  resume_path text,
  status text not null default 'new' check (status in ('new', 'reviewing', 'shortlisted', 'rejected', 'hired')),
  created_at timestamptz not null default now()
);

alter table public.career_applications enable row level security;

revoke all on public.career_applications from anon, authenticated;
grant all on public.career_applications to service_role;

insert into storage.buckets (id, name, public)
values ('career-resumes', 'career-resumes', false)
on conflict (id) do nothing;
