'use server';
import { createClient } from '@/lib/supabase/server';
import { TIPOS_EVENTO, UNIDADES_FORM } from '@/lib/conteudo';

export type Estado = { ok?: boolean; erro?: string; campos?: Record<string, string> };
const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
const ERROS: Record<string, string> = {
  invalid_contact: 'Confira os campos: nome, e-mail, telefone com DDD e os dados do pedido.',
  too_many_contacts: 'Você já enviou algumas mensagens nesta última hora. Tente de novo mais tarde ou fale pelo WhatsApp.',
};

// Contato e evento vão para a função submit_contact do banco (028), que valida de novo e limita o envio.
// Antispam: campo-isca "site" (escondido) e tempo mínimo de preenchimento ("t" = instante em que o formulário abriu).
async function enviar(tipo: 'contato' | 'evento', f: FormData): Promise<Estado> {
  const t = (k: string, max = 120) => String(f.get(k) ?? '').replace(/[\u0000-\u001f\u007f-\u009f]/g, ' ').trim().slice(0, max);
  const campos = Object.fromEntries([...f.keys()].filter(k => !['site', 't'].includes(k)).map(k => [k, t(k, 1000)]));
  if (t('site') || Date.now() - Number(t('t', 20)) < 2500) return { ok: true }; // robô: finge sucesso, não grava
  const nome = t('nome', 80), fone = t('fone', 20), email = t('email').toLowerCase(), msg = t(tipo === 'evento' ? 'obs' : 'mensagem', 1000);
  const unidade = t('unidade', 40), data = t('data', 10), conv = Number(t('convidados', 6)), tipoEvento = t('tipoEvento', 40);
  const foneNum = fone.replace(/\D/g, '');
  const falha = (erro: string): Estado => ({ erro, campos });
  if (!nome) return falha('Informe seu nome.');
  if (!EMAIL.test(email)) return falha('Informe um e-mail válido.');
  if (!/^\d{10,13}$/.test(foneNum)) return falha('Informe um telefone ou WhatsApp com DDD.');
  if (unidade && !UNIDADES_FORM.includes(unidade)) return falha('Escolha uma unidade da lista.');
  if (tipo === 'contato' && !msg) return falha('Escreva a sua mensagem.');
  if (tipo === 'evento') {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(data) || data < new Date().toISOString().slice(0, 10)) return falha('Escolha uma data futura para o evento.');
    if (!Number.isInteger(conv) || conv < 1 || conv > 1000) return falha('Informe o número de convidados (de 1 a 1000).');
    if (!(TIPOS_EVENTO as readonly string[]).includes(tipoEvento)) return falha('Escolha o tipo de evento.');
  }
  const supabase = await createClient();
  const { error } = await supabase.rpc('submit_contact', {
    p_kind: tipo, p_name: nome, p_phone: foneNum, p_email: email, p_subject: t('assunto', 80) || undefined, p_unit: unidade || undefined,
    p_event_date: tipo === 'evento' ? data : undefined, p_event_type: tipo === 'evento' ? tipoEvento : undefined, p_guests: tipo === 'evento' ? conv : undefined, p_message: msg || undefined,
  });
  if (error) return falha(Object.entries(ERROS).find(([c]) => error.message.includes(c))?.[1] ?? 'Não foi possível enviar agora. Tente novamente ou fale pelo WhatsApp.');
  return { ok: true };
}
export async function enviarContato(_: Estado, f: FormData) { return enviar('contato', f); }
export async function enviarEvento(_: Estado, f: FormData) { return enviar('evento', f); }
