// Leituras públicas (sem cookies, só a chave pública + RLS): omakases e a chave das entregas. Sem banco, usa o padrão.
import { cache } from 'react';
import { createClient } from '@supabase/supabase-js';
import type { Database } from '@/lib/database.types';

const banco = () => {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL, chave = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  return url && chave ? createClient<Database>(url, chave, { auth: { persistSession: false, autoRefreshToken: false } }) : null;
};
export const temBanco = () => !!banco();

export type Omakase = { id: number; name: string; description: string; items: string; price_cents: number | null; featured: boolean; active: boolean };
// reserva para o site não ficar vazio sem banco: sem preços (eles só existem no painel)
const PADRAO: Omakase[] = [
  { id: 1, name: 'Omakase One', description: 'Menu completo, sem repetições.', items: 'Seleção completa do chef\nServido em porção única\nSobremesa de cortesia', price_cents: null, featured: false, active: true },
  { id: 2, name: 'Omakase Original', description: 'Menu completo com repetições à vontade.', items: 'Rodízio completo do chef\nRepetições ilimitadas\nTodas as iguarias do menu clássico\nSobremesa de cortesia', price_cents: null, featured: true, active: true },
  { id: 3, name: 'Omakase Especial', description: 'Repetições à vontade e iguarias exclusivas.', items: 'Tudo do Omakase Original\nRepetições ilimitadas\nLagosta e atum Bluefin\nSobremesa de cortesia', price_cents: null, featured: false, active: true },
];

export const omakases = cache(async (): Promise<Omakase[]> => {
  const sb = banco();
  if (!sb) return PADRAO;
  const { data, error } = await sb.from('omakases').select('id, name, description, items, price_cents, featured, active').eq('active', true).order('id');
  return error || !data ? PADRAO : data;
});

// Entregas/delivery: desligadas por padrão (o restaurante trabalha com reserva). Só o Dev liga, no painel.
export const entregasAtivas = cache(async () => {
  const sb = banco();
  if (!sb) return false;
  const { data } = await sb.from('store_settings').select('delivery_enabled').maybeSingle();
  return data?.delivery_enabled === true;
});
