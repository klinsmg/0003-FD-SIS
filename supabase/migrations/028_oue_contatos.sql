-- 028: mensagens de contato e pedidos de evento enviados pelo site (visitante sem login).
-- Só a função submit_contact grava; a leitura é do admin. Limite por e-mail/telefone contra spam.
create table public.contact_requests (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('contato', 'evento')),
  name text not null check (char_length(name) between 1 and 80),
  phone text not null check (phone ~ '^[0-9]{10,13}$'),
  email text not null check (char_length(email) between 5 and 120),
  subject text check (char_length(subject) <= 80),
  unit text check (char_length(unit) <= 40),
  event_date date,
  event_type text check (char_length(event_type) <= 40),
  guests int check (guests between 1 and 1000),
  message text check (char_length(message) <= 1000),
  status text not null default 'new' check (status in ('new', 'done')),
  created_at timestamptz not null default now()
);
create index contact_requests_criado on public.contact_requests (created_at desc);
alter table public.contact_requests enable row level security;
revoke all on public.contact_requests from anon, authenticated;
grant select on public.contact_requests to authenticated;
grant update (status) on public.contact_requests to authenticated;
create policy contatos_admin_le on public.contact_requests for select to authenticated using ((select public.is_admin()));
create policy contatos_admin_edita on public.contact_requests for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));

create or replace function public.submit_contact(p_kind text, p_name text, p_phone text, p_email text, p_subject text default null,
  p_unit text default null, p_event_date date default null, p_event_type text default null, p_guests int default null, p_message text default null)
returns uuid language plpgsql security definer set search_path = '' as $$
declare
  v_name text := btrim(regexp_replace(coalesce(p_name, ''), '[[:cntrl:]]', ' ', 'g'));
  v_phone text := regexp_replace(coalesce(p_phone, ''), '\D', '', 'g');
  v_email text := lower(btrim(coalesce(p_email, '')));
  v_msg text := nullif(btrim(regexp_replace(coalesce(p_message, ''), '[[:cntrl:]]', ' ', 'g')), '');
  v_id uuid;
begin
  if p_kind not in ('contato', 'evento') or char_length(v_name) not between 1 and 80 or v_phone !~ '^[0-9]{10,13}$'
     or v_email !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' or char_length(v_email) > 120 or coalesce(char_length(v_msg), 0) > 1000
     or (p_kind = 'contato' and v_msg is null)
     or (p_kind = 'evento' and (p_event_date is null or p_event_date < current_date or p_event_date > current_date + 730 or p_guests is null or p_guests not between 1 and 1000)) then
    raise exception 'invalid_contact' using errcode = '22023';
  end if;
  if (select count(*) from public.contact_requests c where (c.email = v_email or c.phone = v_phone) and c.created_at > now() - interval '1 hour') >= 3 then
    raise exception 'too_many_contacts' using errcode = 'P0001';
  end if;
  insert into public.contact_requests (kind, name, phone, email, subject, unit, event_date, event_type, guests, message)
  values (p_kind, v_name, v_phone, v_email, left(btrim(p_subject), 80), left(btrim(p_unit), 40), p_event_date, left(btrim(p_event_type), 40), p_guests, v_msg)
  returning id into v_id;
  return v_id;
end;
$$;
revoke all on function public.submit_contact(text, text, text, text, text, text, date, text, int, text) from public;
grant execute on function public.submit_contact(text, text, text, text, text, text, date, text, int, text) to anon, authenticated;
