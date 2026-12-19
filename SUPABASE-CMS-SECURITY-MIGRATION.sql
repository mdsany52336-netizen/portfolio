-- Portfolio CMS security migration
-- Project: Sunny Portfolio
-- Admin: mdsany52336@gmail.com
-- Run this only in the Sunny Portfolio project's SQL Editor.
-- This replaces policies ONLY on portfolio_content and portfolio_site_settings.
-- It does not modify comments, FAQs, likes, or Storage policies.

begin;

alter table public.portfolio_content enable row level security;
alter table public.portfolio_site_settings enable row level security;

-- Remove existing policies on these two CMS tables so permissive old policies
-- cannot combine with the new admin-only rules. No rows or table definitions are deleted.
do $$
declare p record;
begin
  for p in
    select schemaname, tablename, policyname
    from pg_policies
    where schemaname = 'public'
      and tablename in ('portfolio_content', 'portfolio_site_settings')
  loop
    execute format('drop policy if exists %I on %I.%I', p.policyname, p.schemaname, p.tablename);
  end loop;
end $$;

-- CMS content: admin has full CRUD; visitors can read published rows only.
create policy "cms_admin_full_access"
on public.portfolio_content
for all to authenticated
using ((auth.jwt() ->> 'email') = 'mdsany52336@gmail.com')
with check ((auth.jwt() ->> 'email') = 'mdsany52336@gmail.com');

create policy "cms_public_read_published"
on public.portfolio_content
for select to anon, authenticated
using (is_published = true);

-- Site settings: admin has full CRUD. Public can read only the public-facing
-- setting keys used by the website. Do not put secrets in these JSON values.
create policy "cms_settings_admin_full_access"
on public.portfolio_site_settings
for all to authenticated
using ((auth.jwt() ->> 'email') = 'mdsany52336@gmail.com')
with check ((auth.jwt() ->> 'email') = 'mdsany52336@gmail.com');

create policy "cms_settings_public_read_safe_keys"
on public.portfolio_site_settings
for select to anon, authenticated
using (setting_key in ('profile', 'contact', 'social', 'site'));

commit;

-- After running, inspect Database > Policies and confirm the four policies above.
