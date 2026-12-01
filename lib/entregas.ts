import { notFound } from 'next/navigation';
import { entregasAtivas } from '@/lib/publico';

// páginas e ações de delivery: 404 enquanto o Dev não ligar as entregas
export async function exigirEntregas() {
  if (!(await entregasAtivas())) notFound();
}
