import Link from 'next/link';
import { BlocoReserva, Bebidas, CardsOmakase, Cinema } from '@/components/Secoes';
import { como, iguarias, videos } from '@/lib/conteudo';
import { omakasesSite } from '@/lib/publico';
import { json, migalhaLd } from '@/lib/seo';

export const metadata = { title: 'Experiência', description: 'Três formas de viver o OUE: Omakase One, Origin e Special, com sequências assinadas pelo Chef Anderson Haruo, iguarias premium e harmonização.' };

export default async function Experiencia() {
  const menu = await omakasesSite();
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json(migalhaLd('Experiência', '/experiencia')) }} />
      <section className="hx-hero hx-hero-menor" aria-labelledby="ex-t">
        <Cinema img="torre" video={videos.experiencia} prioridade />
        <div className="wrap hx-hero-txt">
          <h1 id="ex-t">Três formas de viver o <em>OUE.</em></h1>
          <p className="lead">Sequências assinadas pelo Chef Anderson Haruo, criadas para transformar cada jantar em uma experiência.</p>
          <div className="mt-[26px]"><Link className="btn btn-p" href="/reserva" data-cta-hero="">Reservar uma mesa</Link></div>
        </div>
      </section>

      <section className="sec wrap" aria-labelledby="como-t">
        <header className="sec-cab" data-reveal><p className="script">como funciona</p><h2 id="como-t">Confie no <em>chef</em></h2></header>
        <ol className="passos">{como.map(([t, x], n) => <li key={t} data-reveal><span>{n + 1}</span><h3>{t}</h3><p>{x}</p></li>)}</ol>
      </section>

      <section className="sec wrap" aria-labelledby="omk-t">
        <header className="sec-cab" data-reveal><p className="script">os omakases</p><h2 id="omk-t">One, Origin e <em>Special</em></h2></header>
        <CardsOmakase lista={menu} detalhado />
        <p className="nota centro">Bebidas e serviço cobrados à parte. Valores sujeitos a alteração.</p>
      </section>

      <section className="sec wrap" aria-labelledby="ig-t">
        <header className="sec-cab" data-reveal><p className="script">iguarias premium</p><h2 id="ig-t">Ingredientes <em>nobres</em></h2></header>
        <ul className="mosaico">{iguarias.map(([t, x]) => <li key={t} data-reveal><h3>{t}</h3><p>{x}</p></li>)}</ul>
      </section>

      <Bebidas titulo="Harmonização" />

      <section className="sec wrap" id="eventos" aria-labelledby="ev-t">
        <header className="sec-cab" data-reveal>
          <p className="script">eventos</p><h2 id="ev-t">Aniversários, jantares e <em>celebrações</em></h2>
          <p>Aniversários, jantares corporativos, encontros e celebrações privadas, com o ambiente e a atenção do OUE.</p>
          <Link className="btn btn-o" href="/eventos">Solicitar proposta para eventos</Link>
        </header>
      </section>

      <BlocoReserva />
    </main>
  );
}
