'use client';
import { ehPainel } from '@/lib/rotas';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';

// "Reservar mesa" no cabeçalho. Em página com o botão da hero (data-cta-hero), só aparece quando esse botão sai da tela.
export default function CtaTopo() {
  const caminho = usePathname();
  const ref = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const el = ref.current;
    const hero = document.querySelector('[data-cta-hero]');
    if (!el || !hero) return;
    const io = new IntersectionObserver(([e]) => el.classList.toggle('fora', !e.isIntersecting), { rootMargin: '-76px 0px 0px 0px' }); // desconta o cabeçalho fixo
    io.observe(hero);
    return () => io.disconnect();
  }, [caminho]);

  if (ehPainel(caminho) || ['/reserva', '/entregador', '/cozinha', '/login'].some(r => caminho === r || caminho.startsWith(r + '/'))) return null;
  return <Link ref={ref} className="btn btn-p topo-cta" href="/reserva">Reservar uma mesa</Link>;
}
