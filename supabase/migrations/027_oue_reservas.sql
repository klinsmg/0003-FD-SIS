-- 027: OUE Sushi. Reserva de mesa, os 3 omakases editáveis, almoço + jantar nos horários, dados da casa e entregas
-- desligadas por padrão (só o Dev liga). ATENÇÃO: é para o banco da OUE; sobrescreve dados da loja e horários.
-- Volta atrás: supabase/rollback/027_down.sql

-- 1) dados da casa e chave das entregas
alter table public.store_settings add column if not exists delivery_enabled boolean not null default false;
insert into public.store_settings (id, name, whatsapp, instagram_url, address_street, address_district, address_zip)
values (true, 'OUE Sushi', '5511981285611', 'https://www.instagram.com/ouesushi/', 'Al. Rio Negro, 585', 'Alphaville Industrial, Barueri - SP', '06454000')
on conflict (id) do update set name = excluded.name, whatsapp = excluded.whatsapp, instagram_url = excluded.instagram_url,
  address_street = excluded.address_street, address_district = excluded.address_district, address_zip = excluded.address_zip,
  email = null, founded_year = null, menu_notice = null;

-- só o Dev muda a chave (a Loja continua podendo mudar o resto, como a impressão); auth.uid() nulo = SQL manual
create or replace function public.guard_delivery_toggle()
returns trigger language plpgsql set search_path = '' as $$
begin
  if new.delivery_enabled is distinct from old.delivery_enabled and (select auth.uid()) is not null and not public.is_dev() then
    raise exception 'forbidden' using errcode = '42501';
  end if;
  return new;
end;
$$;
drop trigger if exists store_settings_delivery_guard on public.store_settings;
create trigger store_settings_delivery_guard before update on public.store_settings
  for each row execute function public.guard_delivery_toggle();

-- com as entregas desligadas o cliente não grava pedido, nem chamando a API direto
create or replace function public.guard_orders_enabled()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if (select auth.uid()) is not null and not coalesce((select delivery_enabled from public.store_settings), false) then
    raise exception 'delivery_disabled' using errcode = '42501';
  end if;
  return new;
end;
$$;
revoke all on function public.guard_orders_enabled() from public, anon, authenticated;
drop trigger if exists orders_enabled_guard on public.orders;
create trigger orders_enabled_guard before insert on public.orders for each row execute function public.guard_orders_enabled();

-- 2) horários: um período de almoço opcional, além do período principal
alter table public.business_hours add column if not exists lunch_opens_at time;
alter table public.business_hours add column if not exists lunch_closes_at time;
alter table public.business_hours drop constraint if exists business_hours_lunch_check;
alter table public.business_hours add constraint business_hours_lunch_check check (
  (lunch_opens_at is null and lunch_closes_at is null) or (lunch_opens_at < lunch_closes_at));
-- horários de partida (confirmar com o dono; editáveis em Configurações > Horários)
insert into public.business_hours (weekday, lunch_opens_at, lunch_closes_at, opens_at, closes_at, closes_next_day, closed) values
  (0, null, null, '12:00', '23:00', false, false),
  (1, '12:00', '15:00', '18:00', '23:00', false, false),
  (2, '12:00', '15:00', '18:00', '23:00', false, false),
  (3, '12:00', '15:00', '18:00', '23:00', false, false),
  (4, '12:00', '15:00', '18:00', '23:00', false, false),
  (5, '12:00', '15:00', '18:00', '00:00', true, false),
  (6, null, null, '12:00', '00:00', true, false)
on conflict (weekday) do update set lunch_opens_at = excluded.lunch_opens_at, lunch_closes_at = excluded.lunch_closes_at,
  opens_at = excluded.opens_at, closes_at = excluded.closes_at, closes_next_day = excluded.closes_next_day, closed = excluded.closed;

-- 3) os 3 omakases: não se cria nem se apaga, só se edita. Preço vazio = "sob consulta".
create table public.omakases (
  id          smallint primary key check (id between 1 and 3),
  name        text not null check (char_length(name) between 1 and 60),
  description text not null default '' check (char_length(description) <= 300),
  items       text not null default '' check (char_length(items) <= 600),  -- um destaque por linha
  price_cents integer check (price_cents between 0 and 10000000),
  featured    boolean not null default false,
  active      boolean not null default true,
  updated_at  timestamptz not null default now()
);
create trigger omakases_set_updated_at before update on public.omakases for each row execute function public.set_updated_at();
insert into public.omakases (id, name, description, items, featured) values
  (1, 'Omakase One', 'Menu completo, sem repetições.', E'Seleção completa do chef\nServido em porção única\nSobremesa de cortesia', false),
  (2, 'Omakase Original', 'Menu completo com repetições à vontade.', E'Rodízio completo do chef\nRepetições ilimitadas\nTodas as iguarias do menu clássico\nSobremesa de cortesia', true),
  (3, 'Omakase Especial', 'Repetições à vontade e iguarias exclusivas.', E'Tudo do Omakase Original\nRepetições ilimitadas\nLagosta e atum Bluefin\nSobremesa de cortesia', false);
alter table public.omakases enable row level security;
revoke all on public.omakases from anon, authenticated;
grant select on public.omakases to anon, authenticated;
grant update (name, description, items, price_cents, featured, active) on public.omakases to authenticated;
create policy omakases_publico on public.omakases for select to anon, authenticated using (active);
create policy omakases_admin_le on public.omakases for select to authenticated using ((select public.is_admin()));
create policy omakases_admin_edita on public.omakases for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));

-- 4) reservas
create table public.reservations (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null references auth.users (id) on delete cascade,
  name        text not null check (char_length(name) between 1 and 60),
  phone       text not null check (phone ~ '^[0-9]{10,13}$'),
  reserved_at timestamptz not null,
  party_size  smallint not null check (party_size between 1 and 20),
  omakase_id  smallint references public.omakases (id),
  notes       text check (char_length(notes) <= 300),
  status      text not null default 'pending' check (status in ('pending', 'confirmed', 'cancelled', 'done', 'no_show')),
  created_at  timestamptz not null default now()
);
create index reservations_quando on public.reservations (reserved_at);
create index reservations_dono on public.reservations (user_id, reserved_at);
create index reservations_omakase on public.reservations (omakase_id);
alter table public.reservations enable row level security;
revoke all on public.reservations from anon, authenticated;
grant select on public.reservations to authenticated;
grant update (status) on public.reservations to authenticated;
create policy reservas_dono on public.reservations for select to authenticated using (user_id = (select auth.uid()));
create policy reservas_admin_le on public.reservations for select to authenticated using ((select public.is_admin()));
create policy reservas_admin_edita on public.reservations for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));

-- única forma de criar: confere login, antecedência (1 h a 60 dias), horário de funcionamento e limite por conta
create or replace function public.create_reservation(p_name text, p_phone text, p_date date, p_time time, p_party int,
  p_omakase smallint default null, p_notes text default null)
returns uuid language plpgsql security definer set search_path = '' as $$
declare
  v_uid uuid := (select auth.uid());
  v_when timestamptz := (p_date + p_time) at time zone 'America/Sao_Paulo';
  v_name text := btrim(regexp_replace(coalesce(p_name, ''), '[[:cntrl:]]', ' ', 'g'));
  v_phone text := regexp_replace(coalesce(p_phone, ''), '\D', '', 'g');
  v_notes text := nullif(btrim(regexp_replace(coalesce(p_notes, ''), '[[:cntrl:]]', ' ', 'g')), '');
  v_id uuid;
begin
  if v_uid is null then raise exception 'forbidden' using errcode = '42501'; end if;
  if char_length(v_name) not between 1 and 60 or v_phone !~ '^[0-9]{10,13}$' or p_party is null or p_party not between 1 and 20
     or coalesce(char_length(v_notes), 0) > 300 then
    raise exception 'invalid_reservation' using errcode = '22023';
  end if;
  if v_when is null or v_when < now() + interval '1 hour' or v_when > now() + interval '60 days' then
    raise exception 'invalid_date' using errcode = '22023';
  end if;
  if not exists (select 1 from public.business_hours h
                  where h.weekday = extract(dow from p_date) and not h.closed
                    and ((p_time >= h.lunch_opens_at and p_time < h.lunch_closes_at)
                      or (p_time >= h.opens_at and (h.closes_next_day or p_time < h.closes_at)))) then
    raise exception 'closed_at_time' using errcode = '22023';
  end if;
  if p_omakase is not null and not exists (select 1 from public.omakases o where o.id = p_omakase and o.active) then
    raise exception 'invalid_reservation' using errcode = '22023';
  end if;
  perform pg_advisory_xact_lock(hashtext(v_uid::text));
  if (select count(*) from public.reservations r where r.user_id = v_uid and r.status in ('pending', 'confirmed') and r.reserved_at > now()) >= 3 then
    raise exception 'too_many_reservations' using errcode = 'P0001';
  end if;
  insert into public.reservations (user_id, name, phone, reserved_at, party_size, omakase_id, notes)
  values (v_uid, v_name, v_phone, v_when, p_party, p_omakase, v_notes) returning id into v_id;
  return v_id;
end;
$$;

create or replace function public.cancel_reservation(p_id uuid)
returns void language plpgsql security definer set search_path = '' as $$
begin
  update public.reservations set status = 'cancelled'
   where id = p_id and user_id = (select auth.uid()) and status in ('pending', 'confirmed') and reserved_at > now();
  if not found then raise exception 'not_found' using errcode = 'P0002'; end if;
end;
$$;
revoke all on function public.create_reservation(text, text, date, time, int, smallint, text), public.cancel_reservation(uuid) from public, anon;
grant execute on function public.create_reservation(text, text, date, time, int, smallint, text), public.cancel_reservation(uuid) to authenticated;
