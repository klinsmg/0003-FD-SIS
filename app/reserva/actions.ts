'use server';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { createClient } from '@/lib/supabase/server';

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const ERROS = ['invalid_date', 'closed_at_time', 'too_many_reservations', 'invalid_reservation'];

// A validação de verdade (horário de funcionamento, antecedência, limite) está no banco: create_reservation (027).
export async function reservar(f: FormData) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    (await cookies()).set('voltar', 'reserva', { maxAge: 600, path: '/', httpOnly: true, sameSite: 'lax' });
    redirect('/login');
  }
  const t = (k: string) => String(f.get(k) ?? '').trim().slice(0, 300);
  const data = t('data'), hora = t('hora'), pessoas = Number(t('pessoas')), omakase = Number(t('omakase'));
  if (!/^\d{4}-\d{2}-\d{2}$/.test(data) || !/^\d{2}:\d{2}$/.test(hora) || !Number.isInteger(pessoas)) redirect('/reserva?erro=invalid_reservation');
  const { error } = await supabase.rpc('create_reservation', {
    p_name: t('nome'), p_phone: t('fone'), p_date: data, p_time: hora, p_party: pessoas,
    p_omakase: [1, 2, 3].includes(omakase) ? omakase : undefined, p_notes: t('obs') || undefined,
  });
  if (error) redirect(`/reserva?erro=${ERROS.find(c => error.message.includes(c)) ?? 'falha'}`);
  revalidatePath('/conta');
  revalidatePath('/[painel]', 'layout');
  redirect('/conta?reservado=1');
}

export async function cancelarReserva(f: FormData) {
  const supabase = await createClient();
  const id = String(f.get('id') ?? '');
  if (UUID.test(id)) await supabase.rpc('cancel_reservation', { p_id: id });
  revalidatePath('/conta');
  revalidatePath('/[painel]', 'layout');
  redirect('/conta');
}
