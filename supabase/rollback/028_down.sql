-- Desfaz a 028 (apaga as mensagens de contato e eventos).
drop function if exists public.submit_contact(text, text, text, text, text, text, date, text, int, text);
drop table if exists public.contact_requests;
