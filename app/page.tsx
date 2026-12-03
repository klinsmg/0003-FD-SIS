import Image from 'next/image';
import Link from 'next/link';
import { BlocoReserva, Bebidas, CardsOmakase, Cinema, Depoimentos } from '@/components/Secoes';
import { autoridade, chef, videos } from '@/lib/conteudo';
import { omakasesSite } from '@/lib/publico';
import { ALT, foto } from '@/lib/alt';

export const metadata = {
  description: 'OUE Sushi: omakase assinado pelo Chef Anderson Haruo, em um ambiente de luz, música ao vivo e celebração. Conheça os formatos One, Origin e Special e reserve sua mesa.',
};
const galeria: (keyof typeof ALT)[] = ['salao', 'letreiro', 'torre', 'sashimi', 'ovas'];

export default async function Home() {
  const menu = await omakasesSite();
  return (
    <main>
      <section className="hx-hero" aria-labelledby="hero-t">
        <Cinema img="salao" video={videos.hero} prioridade />
        <div className="wrap hx-hero-txt">
          <Image className="hx-hero-logo" src="/img/oue/logo.webp" alt="OUE Sushi" width={72} height={72} priority />
          <h1 id="hero-t">Uma experiência japonesa para ser <em>vivida.</em></h1>
          <p className="lead">Omakase assinado pelo Chef Anderson Haruo, em um ambiente de luz, música e celebração.</p>
          <div className="flex flex-wrap gap-3 mt-[26px]">
            {/* data-cta-hero: o "Reservar uma mesa" do cabeçalho só aparece quando este botão sai da tela */}
            <Link className="btn btn-p" href="/reserva" data-cta-hero="">Reservar uma mesa</Link>
            <Link className="btn btn-o" href="/experiencia">Conhecer a experiência</Link>
          </div>
        </div>
      </section>

      <ul className="faixa-aut" aria-label="Reconhecimentos">
        {autoridade.map(t => <li key={t}>{t}</li>)}
      </ul>

      <section className="sec wrap manifesto" aria-labelledby="man-t">
        <div data-reveal>
          <p className="script">o manifesto</p>
          <h2 id="man-t">No OUE Sushi, cada noite é conduzida pelo Chef Anderson Haruo.</h2>
          <p className="grande">Uma celebração da precisão japonesa, dos ingredientes nobres e do prazer de estar à mesa.</p>
          <Link className="btn btn-o" href="/experiencia">Descobrir a experiência</Link>
        </div>
        <div className="man-img" data-reveal><Image src={foto('letreiro')} alt={ALT.letreiro} width={900} height={1125} sizes="(min-width:900px) 40vw, 92vw" /></div>
      </section>

      <section className="faixa-vinho" id="chef" aria-labelledby="chef-t">
        <div className="wrap rod-grid">
          <div className="chef-foto" data-reveal><Image src={foto('chef')} alt={ALT.chef} width={800} height={800} sizes="(min-width:900px) 40vw, 92vw" /></div>
          <div className="rod-txt" data-reveal>
            <p className="script">o chef</p>
            <h2 id="chef-t">{chef.nome}</h2>
            <p>{chef.resumo}</p>
            <ul className="selos">{chef.destaques.map(d => <li key={d}>{d}</li>)}</ul>
            <Link className="btn btn-o" href="/chef-haruo">Conhecer o Chef Haruo</Link>
          </div>
        </div>
      </section>

      <section className="sec wrap" id="omakases" aria-labelledby="omk-t">
        <header className="sec-cab" data-reveal><p className="script">os três omakases</p><h2 id="omk-t">Escolha a sua <em>experiência</em></h2></header>
        <CardsOmakase lista={menu} />
        <p className="nota centro">Bebidas e serviço cobrados à parte. Valores sujeitos a alteração.</p>
      </section>

      <section className="sec ambiente" id="ambiente" aria-labelledby="amb-t">
        <header className="sec-cab wrap" data-reveal>
          <h2 id="amb-t">Luz baixa. Música ao vivo. Uma noite para <em>ficar.</em></h2>
          <p>Um salão amplo, de luz quente e tons de vermelho, onde cada celebração ganha o seu ritmo, com música ao vivo e a bancada do chef como cenário.</p>
        </header>
        <ul className="galeria" tabIndex={0} aria-label="Galeria do ambiente, role para o lado">
          {galeria.map(k => <li key={k}><Image src={foto(k)} alt={ALT[k]} width={640} height={800} sizes="(min-width:900px) 24vw, 70vw" /></li>)}
        </ul>
      </section>

      <Bebidas />
      <Depoimentos />
      <BlocoReserva />
    </main>
  );
}
