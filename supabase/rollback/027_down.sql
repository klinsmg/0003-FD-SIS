-- Desfaz a 027 (apaga reservas e omakases). Os dados da loja e os horários anteriores não voltam sozinhos.
drop function if exists public.create_reservation(text, text, date, time, int, smallint, text);
drop function if exists public.cancel_reservation(uuid);
drop table if exists public.reservations;
drop table if exists public.omakases;
drop trigger if exists orders_enabled_guard on public.orders;
drop function if exists public.guard_orders_enabled();
drop trigger if exists store_settings_delivery_guard on public.store_settings;
drop function if exists public.guard_delivery_toggle();
alter table public.store_settings drop column if exists delivery_enabled;
alter table public.business_hours drop constraint if exists business_hours_lunch_check;
alter table public.business_hours drop column if exists lunch_opens_at, drop column if exists lunch_closes_at;
