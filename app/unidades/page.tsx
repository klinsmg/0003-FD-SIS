import Link from 'next/link';
import Mapa from '@/components/Mapa';
import { Topo } from '@/components/Secoes';
import { horariosLoja } from '@/lib/horarios';
import { info, mapa, wa } from '@/lib/info';
import { unidades } from '@/lib/conteudo';
import { json, migalhaLd } from '@/lib/seo';

export const metadata = { title: 'Unidades', description: 'OUE Sushi Alphaville: endereço, mapa, horários e contato. Reserve a sua mesa.' };

export default async function Unidades() {
  const horarios = await horariosLoja();
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json(migalhaLd('Unidades', '/unidades')) }} />
      <Topo eyebrow="unidades" titulo={<>Onde <em>nos encontrar</em></>} texto="Endereço, horários e contato de cada unidade do OUE Sushi." />
      <div className="wrap">
        {unidades.map(u => (
          <section key={u.slug} className="unidade" aria-labelledby={`u-${u.slug}`}>
            <div>
              <h2 id={`u-${u.slug}`}>OUE {u.nome}</h2>
              <address><a href={mapa} target="_blank" rel="noopener noreferrer">{u.endereco}</a></address>
              <h3>Horários</h3>
              <dl className="hor">{horarios.map(([d, h]) => <div key={d}><dt>{d}</dt><dd>{h}</dd></div>)}</dl>
              <h3>Contato</h3>
              <ul className="canais"><li><b>WhatsApp</b><a href={wa()} target="_blank" rel="noopener noreferrer">{info.fone}</a></li><li><b>Instagram</b><a href={info.insta} target="_blank" rel="noopener noreferrer">{info.instaUser}</a></li></ul>
              <div className="flex flex-wrap gap-3 mt-[26px]"><Link className="btn btn-p" href="/reserva">Reservar uma mesa</Link><a className="btn btn-o" href={mapa} target="_blank" rel="noopener noreferrer">Como chegar</a></div>
            </div>
            <Mapa />
          </section>
        ))}
      </div>
    </main>
  );
}
