import Link from 'next/link';
import type { Omakase } from '@/lib/publico';
import { reais } from '@/lib/conta';

// Cards lado a lado dos omakases (nome, preço, descrição e destaques vêm do painel).
export default function Omakases({ lista }: { lista: Omakase[] }) {
  return (
    <ul className="omk">
      {lista.map(o => (
        <li key={o.id} className={o.featured ? 'omk-card destaque' : 'omk-card'} data-reveal>
          {o.featured && <p className="omk-selo">Mais pedido</p>}
          <h3>{o.name}</h3>
          <p className="omk-preco">{o.price_cents == null ? 'Valor sob consulta' : <>{reais(o.price_cents)} <small>/ pessoa</small></>}</p>
          <p>{o.description}</p>
          <ul>{o.items.split('\n').filter(Boolean).map(i => <li key={i}>{i}</li>)}</ul>
          <Link className={o.featured ? 'btn btn-p' : 'btn btn-o'} href={`/reserva?omakase=${o.id}`}>Reservar</Link>
        </li>
      ))}
    </ul>
  );
}
