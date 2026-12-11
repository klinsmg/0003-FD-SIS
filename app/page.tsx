import Image from 'next/image';
import Link from 'next/link';
import { BlocoReserva, Cinema } from '@/components/Secoes';
import Vitrine from '@/components/Vitrine';
import OmakasesFoco from '@/components/OmakasesFoco';
import { chef, videos } from '@/lib/conteudo';
import { omakasesSite } from '@/lib/publico';
import { ALT, foto } from '@/lib/alt';

export const metadata = {
  description: 'OUE Sushi: omakase assinado pelo Chef Anderson Haruo, em um ambiente de luz, música ao vivo e celebração. Conheça os formatos One, Origin e Special e reserve sua mesa.',
};

export default async function Home() {
  const menu = await omakasesSite();
  return (
    <main>
      <section className="hx-hero hx-hero-cheia" aria-labelledby="hero-t">
        <Cinema img="hero" qualidade={85} video={videos.hero} prioridade />
        <div className="wrap hx-hero-txt">
          <h1 id="hero-t"><Image data-logo-hero="" className="hx-logo" src="/img/oue/logo-hero.png" alt="" width={698} height={478} priority /><span className="sr-only">OUE Sushi</span></h1>
          <p className="lead">O melhor Omakase de São Paulo</p>
          <div className="flex flex-wrap gap-3 mt-[26px]">
            {/* data-cta-hero: o "Reservar uma mesa" do cabeçalho só aparece quando este botão sai da tela */}
            <Link className="btn btn-p" href="/reserva" data-cta-hero="">Reservar uma mesa</Link>
            <Link className="btn btn-o" href="/experiencia">A experiência</Link>
          </div>
        </div>
      </section>

      <section className="sec wrap cozinha" aria-labelledby="coz-t">
        <div className="coz-z">
          <div className="coz-txt" data-reveal>
            <p className="script">a nossa cozinha</p>
            <h2 id="coz-t">Antes do sabor, <em>o arrepio.</em></h2>
            <p>A vieira chega sobre o gelo e a mesa silencia. No omakase do Chef Anderson Haruo, você só precisa se entregar.</p>
          </div>
          <div className="coz-img" data-reveal><Image src={foto('prato-vieiras')} alt={ALT['prato-vieiras']} width={900} height={1125} sizes="(min-width:860px) 460px, 92vw" /></div>
        </div>
        <div className="coz-z coz-z2">
          <div className="coz-txt" data-reveal>
            <h3>E então, o fogo.</h3>
            <p>O teriyaki ainda brilha, o perfume da brasa chega primeiro. E o Tamago OUE se rompe sobre ovas e vinagrete trufado.</p>
            <Link className="btn btn-o" href="/reserva">Quero provar</Link>
          </div>
          <div className="coz-img" data-reveal><Image src={foto('prato-espetinhos')} alt={ALT['prato-espetinhos']} width={900} height={1125} sizes="(min-width:860px) 460px, 92vw" /></div>
        </div>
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

      <section className="sec ambiente" id="pratos" aria-labelledby="pratos-t">
        <header className="sec-cab wrap" data-reveal><h2 id="pratos-t">Das mãos do chef, <em>à sua mesa.</em></h2></header>
        <Vitrine />
      </section>

      <BlocoReserva />
    </main>
  );
}
