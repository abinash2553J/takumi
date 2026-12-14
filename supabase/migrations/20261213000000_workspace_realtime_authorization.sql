do $$
begin
  if not exists (select 1 from pg_roles where rolname = 'takumi_realtime') then
    create role takumi_realtime nologin;
  end if;
end
$$;

grant takumi_realtime to authenticator;
grant usage on schema realtime to takumi_realtime;
grant usage on schema auth to takumi_realtime;
grant execute on function auth.jwt() to takumi_realtime;
grant execute on function realtime.topic() to takumi_realtime;
grant select, insert on realtime.messages to takumi_realtime;
revoke all on schema public from takumi_realtime;
revoke all on all tables in schema public from takumi_realtime;

drop policy if exists "Takumi workspace document broadcast read" on realtime.messages;
create policy "Takumi workspace document broadcast read"
on realtime.messages
for select
to takumi_realtime
using (
  extension = 'broadcast'
  and (select realtime.topic()) = 'doc:' || (select auth.jwt() ->> 'workspace_id')
);

drop policy if exists "Takumi workspace document broadcast write" on realtime.messages;
create policy "Takumi workspace document broadcast write"
on realtime.messages
for insert
to takumi_realtime
with check (
  extension = 'broadcast'
  and (select realtime.topic()) = 'doc:' || (select auth.jwt() ->> 'workspace_id')
);

drop policy if exists "Takumi workspace document broadcast restriction" on realtime.messages;
create policy "Takumi workspace document broadcast restriction"
on realtime.messages
as restrictive
for all
to takumi_realtime
using (
  extension = 'broadcast'
  and (select realtime.topic()) = 'doc:' || (select auth.jwt() ->> 'workspace_id')
)
with check (
  extension = 'broadcast'
  and (select realtime.topic()) = 'doc:' || (select auth.jwt() ->> 'workspace_id')
);
