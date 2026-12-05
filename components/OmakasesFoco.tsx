'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useRef, useState } from 'react';
import type { Omakase } from '@/lib/conteudo';
import { ALT, foto } from '@/lib/alt';

const reais = (n: number) => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });

// Três omakases lado a lado: o destaque (Special) no centro e maior; passar o mouse ou tocar em outro traz ele para o foco.
export default function OmakasesFoco({ lista }: { lista: Omakase[] }) {
  const centro = lista.find(o => o.destaque) ?? lista[1];
  const outros = lista.filter(o => o !== centro);
  const ordem = centro && outros.length === 2 ? [outros[0], centro, outros[1]] : lista;
  const [ativo, setAtivo] = useState(centro?.id);
  const t = useRef<number>(0);

  return (
    <ul className="of">
      {ordem.map(o => {
        const on = o.id === ativo;
        const [rot, ...nome] = o.nome.split(' ');
        return (
          <li key={o.id} className={`of-card${on ? ' on' : ''}`} aria-current={on || undefined}
            onMouseEnter={() => { if (matchMedia('(hover:hover)').matches) { clearTimeout(t.current); t.current = window.setTimeout(() => setAtivo(o.id), 140); } }}
            onMouseLeave={() => { clearTimeout(t.current); if (matchMedia('(hover:hover)').matches) t.current = window.setTimeout(() => setAtivo(centro?.id), 140); }}>
            <Image src={foto(o.img)} alt={ALT[o.img]} fill sizes="(min-width:900px) 40vw, 70vw" quality={85} />
            {o.destaque && <p className="of-selo">Exclusivo</p>}
            <button type="button" className="of-sel" aria-label={`Ver ${o.nome}`} onClick={() => setAtivo(o.id)} />
            <div className="of-txt">
              <span className="of-rot">{rot}</span>
              <h3>{nome.join(' ')}</h3>
              <p className="of-preco">{reais(o.preco)} <small>por pessoa</small></p>
              <div className="of-mais"><div>
                <p className="of-curta">{o.curta}</p>
                <ul>{o.diferenciais.map(x => <li key={x}>{x}</li>)}</ul>
                <Link className={o.destaque ? 'btn btn-p' : 'btn btn-o'} href={`/reserva?omakase=${o.id}`} aria-label={`Reservar ${o.nome}`} tabIndex={on ? undefined : -1}>Reservar</Link>
              </div></div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
