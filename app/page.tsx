import Image from 'next/image';
import Link from 'next/link';
import { BlocoReserva, Cinema } from '@/components/Secoes';
import OmakasesFoco from '@/components/OmakasesFoco';
import { chef, videos } from '@/lib/conteudo';
import { omakasesSite } from '@/lib/publico';
import { ALT, foto } from '@/lib/alt';

export const metadata = {
  description: 'OUE Sushi: omakase assinado pelo Chef Anderson Haruo, em um ambiente de luz, música ao vivo e celebração. Conheça os formatos One, Origin e Special e reserve sua mesa.',
};
const palavras = ['Precisão', 'Fogo', 'Mar', 'Música', 'Celebração'];
const galeria: (keyof typeof ALT)[] = ['salao', 'letreiro', 'torre', 'sashimi', 'ovas'];

export default async function Home() {
  const menu = await omakasesSite();
  return (
    <main>
      <section className="hx-hero hx-hero-cheia" aria-labelledby="hero-t">
        <Cinema img="hero" qualidade={92} video={videos.hero} prioridade />
        <div className="wrap hx-hero-txt">
          <h1 id="hero-t"><Image data-logo-hero="" className="hx-logo" src="/img/oue/logo-hero.png" alt="" width={698} height={478} priority /><span className="sr-only">OUE Sushi</span></h1>
          <p className="lead">Omakase. Luz baixa. Música ao vivo.</p>
          <div className="flex flex-wrap gap-3 mt-[26px]">
            {/* data-cta-hero: o "Reservar uma mesa" do cabeçalho só aparece quando este botão sai da tela */}
            <Link className="btn btn-p" href="/reserva" data-cta-hero="">Reservar uma mesa</Link>
            <Link className="btn btn-o" href="/experiencia">A experiência</Link>
          </div>
        </div>
      </section>

      <ul className="faixa-ouro" aria-hidden="true">
        {palavras.map(t => <li key={t}>{t}</li>)}
      </ul>

      <section className="sec wrap frase" aria-labelledby="man-t">
        <h2 id="man-t" data-reveal>Poucas palavras. <em>Muito desejo.</em></h2>
      </section>

      <section className="faixa-vinho" id="chef" aria-labelledby="chef-t">
        <div className="wrap rod-grid">
          <div className="chef-foto" data-reveal><Image src={foto('chef')} alt={ALT.chef} width={800} height={800} sizes="(min-width:900px) 40vw, 92vw" /></div>
          <div className="rod-txt" data-reveal>
            <p className="script">o chef</p>
            <h2 id="chef-t">{chef.exibicao}</h2>
            <blockquote className="chef-frase">{chef.frase}</blockquote>
            <p>{chef.curto}</p>
            <Link className="btn btn-o" href="/chef-haruo" data-faca="">Conhecer o Chef</Link>
          </div>
        </div>
      </section>

      <section className="sec wrap omk-tela" id="omakases" aria-labelledby="omk-t">
        <header className="sec-cab" data-reveal><h2 id="omk-t">Três formas de <em>se render.</em></h2><p className="of-dica"><span className="t">Toque em um omakase para ver os detalhes</span><span className="m">Passe o mouse sobre um omakase para ver os detalhes</span></p></header>
        <OmakasesFoco lista={menu} />
      </section>

      <section className="sec ambiente" id="ambiente" aria-label="Ambiente">
        <ul className="galeria" tabIndex={0} aria-label="Galeria do ambiente, role para o lado">
          {galeria.map(k => <li key={k}><Image src={foto(k)} alt={ALT[k]} width={640} height={800} sizes="(min-width:900px) 24vw, 70vw" /></li>)}
        </ul>
      </section>

      <BlocoReserva titulo="Sua mesa espera." texto="Escolha a noite." />
    </main>
  );
}
