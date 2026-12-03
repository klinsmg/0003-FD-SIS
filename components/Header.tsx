import Link from 'next/link';
import { nav } from './links';
import Logo from './Logo';
import ContaTopo from './ContaTopo';
import CtaTopo from './CtaTopo';
import { entregasAtivas } from '@/lib/publico';
import { A } from '@/lib/alp';

// Alpine controla o menu mobile (x-data aqui, x-show no <nav>). Ordem: logo, menu, "Reservar mesa", botão do menu (celular)
// e, no extremo direito e sempre visível, a conta. "Delivery" só aparece com as entregas ligadas pelo Dev.
export default async function Header() {
  const entregas = await entregasAtivas();
  const itens = entregas ? [...nav, ['Delivery', '/cardapio'] as const] : nav;
  return (
    <div x-data="{open:false}" className="topo-wrap">
      <header className="topo">
        <Link className="marca" href="/" aria-label="OUE Sushi, início"><Logo priority /></Link>
        <nav className="desk" aria-label="Principal">
          {itens.map(([t, h]) => <Link key={h} href={h}>{t}</Link>)}
        </nav>
        <CtaTopo />
        <button className="menu-btn" aria-label="Abrir menu" aria-controls="menu-mobile" {...A({ 'x-on:click': 'open=!open', 'x-bind:aria-expanded': 'open' })} />
        <ContaTopo entregas={entregas} />
      </header>
      <nav id="menu-mobile" className="menu" aria-label="Principal" x-show="open" x-cloak="" {...A({ 'x-on:click': 'open=false' })}>
        {itens.map(([t, h]) => <Link key={h} href={h}>{t}</Link>)}
        <Link className="btn btn-p" href="/reserva">Reservar uma mesa</Link>
      </nav>
    </div>
  );
}
