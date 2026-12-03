'use server';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { createClient } from '@/lib/supabase/server';

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const ERROS: Record<string, string> = {
  invalid_date: 'Escolha um horário com pelo menos 1 hora de antecedência e no máximo 60 dias à frente.',
  closed_at_time: 'A casa não atende nesse dia e horário. Escolha outro horário.',
  too_many_reservations: 'Você já tem 3 reservas em aberto. Cancele uma em Minha conta para fazer outra.',
  invalid_reservation: 'Confira nome, telefone com DDD, data, horário e número de pessoas (até 20).',
  falha: 'Não foi possível reservar agora. Tente novamente ou fale pelo WhatsApp.',
};
export type EstadoReserva = { erro?: string };

// A validação de verdade (horário de funcionamento, antecedência, limite) está no banco: create_reservation (027).
// Preferências e restrições (RF-045) viajam compactadas no campo de observações (limite do banco: 300 caracteres).
export async function reservar(_: EstadoReserva, f: FormData): Promise<EstadoReserva> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    (await cookies()).set('voltar', 'reserva', { maxAge: 600, path: '/', httpOnly: true, sameSite: 'lax' });
    redirect('/login');
  }
  const t = (k: string, max = 300) => String(f.get(k) ?? '').replace(/[\u0000-\u001f\u007f-\u009f]/g, ' ').trim().slice(0, max);
  const data = t('data'), hora = t('hora'), pessoas = Number(t('pessoas')), omakase = Number(t('omakase'));
  if (!/^\d{4}-\d{2}-\d{2}$/.test(data) || !/^\d{2}:\d{2}$/.test(hora) || !Number.isInteger(pessoas)) return { erro: ERROS.invalid_reservation };
  const niver = /^\d{4}-(\d{2})-(\d{2})$/.exec(t('aniversario')), unidade = t('unidade', 40);
  const notas = [unidade && `Unidade: ${unidade}`, t('restricoes', 50) && `Restrições: ${t('restricoes', 50)}`, t('alergias', 50) && `Alergias: ${t('alergias', 50)}`,
    niver && `Aniversário: ${niver[2]}/${niver[1]}`, t('ocasiao', 30) && `Ocasião: ${t('ocasiao', 30)}`, t('obs', 100) && `Obs: ${t('obs', 100)}`].filter(Boolean).join(' | ').slice(0, 300);
  const { data: id, error } = await supabase.rpc('create_reservation', {
    p_name: t('nome', 60), p_phone: t('fone', 20), p_date: data, p_time: hora, p_party: pessoas,
    p_omakase: [1, 2, 3].includes(omakase) ? omakase : undefined, p_notes: notas || undefined,
  });
  if (error || !id) return { erro: ERROS[Object.keys(ERROS).find(c => error?.message.includes(c)) ?? 'falha'] };
  revalidatePath('/conta');
  revalidatePath('/[painel]', 'layout');
  redirect(`/reserva/confirmada?codigo=${String(id).slice(0, 8).toUpperCase()}`);
}

export async function cancelarReserva(f: FormData) {
  const supabase = await createClient();
  const id = String(f.get('id') ?? '');
  if (UUID.test(id)) await supabase.rpc('cancel_reservation', { p_id: id });
  revalidatePath('/conta');
  revalidatePath('/[painel]', 'layout');
  redirect('/conta');
}
