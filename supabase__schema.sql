create table favorites(id uuid primary key default gen_random_uuid(), user_id uuid references auth.users not null,
 kind text check (kind in ('team','competition')) not null, ref_id text not null, sport text not null,
 notify jsonb default '{"start":true,"goals":true,"ht":false,"ft":true}', unique(user_id,kind,ref_id,sport));
alter table favorites enable row level security;
create policy "own rows" on favorites for all using (auth.uid()=user_id) with check (auth.uid()=user_id);
