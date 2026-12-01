import Image from 'next/image';
import Link from 'next/link';
import Mapa from '@/components/Mapa';
import Omakases from '@/components/Omakases';
import { horariosLoja } from '@/lib/horarios';
import { info, mapa, wa } from '@/lib/info';
import { omakases } from '@/lib/publico';
import { ALT, foto as arquivo } from '@/lib/alt';

const foto = (k: keyof typeof ALT, sizes: string) => <Image src={arquivo(k)} alt={ALT[k]} width={1000} height={1250} sizes={sizes} />;
const galeria: (keyof typeof ALT)[] = ['salao', 'letreiro', 'torre'];
const pratos: [string, keyof typeof ALT][] = [['Sashimis', 'sashimi'], ['Niguiri de vieira', 'vieira'], ['Ebi sweet chili', 'ebi'], ['Ovas no gelo', 'ovas']];

export const metadata = {
  description: 'OUE Sushi em Alphaville: omakase com o chef Anderson Haruo, nos formatos One, Original e Especial. Reserve sua mesa pelo site.',
};

export default async function Home() {
  const [horarios, menu] = await Promise.all([horariosLoja(), omakases()]);
  return (
    <main>
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-txt">
            <p className="script">{info.conceito}</p>
            <h1>O melhor <em>sushiman</em> do Brasil</h1>
            <p className="lead">Uma experiência diferente de tudo que você já viu, pelas mãos do chef {info.chef}.</p>
            <div className="flex flex-wrap gap-3 mt-[26px]">
              {/* data-cta-hero: o "Reservar mesa" do cabeçalho só aparece quando este botão sai da tela */}
              <Link className="btn btn-p" href="/reserva" data-cta-hero="">Reservar mesa</Link>
            </div>
            <ul className="mini-info">
              <li><b>Alphaville</b> · Barueri</li>
              <li><b>Omakase</b> em 3 formatos</li>
              <li><b>Sobremesa</b> de cortesia</li>
            </ul>
          </div>
          <div className="hero-car">
            <Image src={arquivo('salao')} alt={ALT.salao} width={1080} height={1350} sizes="(min-width:900px) 62vw, 100vw" quality={92} priority />
          </div>
        </div>
      </section>

      <section className="sec wrap" id="conceito">
        <header className="sec-cab" data-reveal>
          <p className="script">o conceito</p>
          <h2>Omakase <em>Unlimited</em> Experience</h2>
          <p>
            <i lang="ja">Omakase</i> é confiar no chef. No OUE, ele conduz a refeição: peixes brancos nobres, vieiras,
            polvo, wagyu, king crab, salmão e atum, servidos no ritmo da mesa, em um salão de luz baixa e clima intimista.
          </p>
        </header>
      </section>

      <section className="faixa-vinho" id="chef">
        <div className="wrap rod-grid">
          {/* sem foto do chef ainda: moldura neutra até a imagem oficial chegar */}
          <div className="chef-foto" role="img" aria-label={`Foto do chef ${info.chef} em breve`} data-reveal><span lang="ja" aria-hidden="true">職人</span></div>
          <div className="rod-txt" data-reveal>
            <p className="script">o chef</p>
            <h2>Anderson <em>Haruo</em></h2>
            <p>Premiado duas vezes pelo Guia Michelin e professor da Le Cordon Bleu, o chef assina cada formato do omakase da casa.</p>
            <div className="flex flex-wrap gap-3 mt-[26px]">
              <Link className="btn btn-p" href="/reserva">Reservar com o chef</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="sec wrap" id="omakases">
        <header className="sec-cab" data-reveal>
          <p className="script">nossos omakases</p>
          <h2>Escolha a sua <em>experiência</em></h2>
        </header>
        <Omakases lista={menu} />
        <p className="nota">Bebidas e serviço cobrados à parte. Valores sujeitos a alteração.</p>
      </section>

      <section className="sec wrap" id="espaco">
        <header className="sec-cab" data-reveal>
          <p className="script">o espaço</p>
          <h2>Um salão para <em>ficar</em></h2>
        </header>
        <div className="gal" data-reveal>
          {galeria.map(k => <figure key={k}>{foto(k, '(min-width:900px) 30vw, 45vw')}</figure>)}
        </div>
      </section>

      <section className="sec wrap" id="pratos">
        <header className="sec-cab" data-reveal>
          <p className="script">da bancada</p>
          <h2>Pratos em <em>destaque</em></h2>
        </header>
        <ul className="pratos">
          {pratos.map(([nome, k]) => (
            <li key={k} className="card" data-reveal>
              {foto(k, '(min-width:900px) 25vw, 45vw')}
              <h3 className="card-nome">{nome}</h3>
            </li>
          ))}
        </ul>
      </section>

      <section className="sec wrap" id="experiencia">
        <header className="sec-cab" data-reveal>
          <p className="script">a experiência</p>
          <h2>Para a <em>família</em> toda</h2>
          <p>Espaço kids e mini cinema para os pequenos, enquanto a mesa aproveita o omakase sem pressa.</p>
        </header>
      </section>

      <section className="sec wrap" id="visite">
        <div className="visite-grid">
          <div className="visite-txt" data-reveal>
            <p className="script">localização</p>
            <h2>Alphaville <em>Industrial</em></h2>
            <address>
              <a href={mapa} target="_blank" rel="noopener noreferrer">{info.rua}<br />{info.bairro}</a>
            </address>
            <dl className="hor">
              {horarios.map(([d, h]) => <div key={d}><dt>{d}</dt><dd>{h}</dd></div>)}
            </dl>
            <div className="flex flex-wrap gap-3 mt-[26px]">
              <a className="btn btn-o" href={mapa} target="_blank" rel="noopener noreferrer">Como chegar</a>
              <a className="btn btn-o" href={wa()} target="_blank" rel="noopener noreferrer">WhatsApp</a>
            </div>
          </div>
          <div data-reveal><Mapa /></div>
        </div>
      </section>

      <section className="sec wrap" id="reservar">
        <header className="sec-cab" data-reveal>
          <p className="script">sua mesa</p>
          <h2>Reserve a sua <em>noite</em></h2>
          <p>Escolha o dia, o horário e o formato. A confirmação aparece na sua conta.</p>
          <Link className="btn btn-p" href="/reserva">Reservar mesa</Link>
        </header>
      </section>
    </main>
  );
}
