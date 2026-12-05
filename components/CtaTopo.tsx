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
    const margem = { rootMargin: '-76px 0px 0px 0px' }; // desconta o cabeçalho fixo
    const io = new IntersectionObserver(([e]) => el.classList.toggle('fora', !e.isIntersecting), margem);
    io.observe(hero);
    // mesmo critério para a logo do cabeçalho: só aparece quando a logo da hero (data-logo-hero) sai da tela
    const logo = document.querySelector('[data-logo-hero]');
    const marca = document.querySelector('.marca');
    const io2 = logo && marca ? new IntersectionObserver(([e]) => marca.classList.toggle('fora', !e.isIntersecting), margem) : null;
    if (logo) io2?.observe(logo);
    return () => { io.disconnect(); io2?.disconnect(); marca?.classList.remove('fora'); };
  }, [caminho]);

  if (ehPainel(caminho) || ['/reserva', '/entregador', '/cozinha', '/login'].some(r => caminho === r || caminho.startsWith(r + '/'))) return null;
  return <Link ref={ref} className="btn btn-p topo-cta" href="/reserva">Reservar uma mesa</Link>;
}
