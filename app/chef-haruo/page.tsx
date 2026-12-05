import Image from 'next/image';
import { BlocoReserva } from '@/components/Secoes';
import { chef } from '@/lib/conteudo';
import { ALT, foto } from '@/lib/alt';
import { json, migalhaLd } from '@/lib/seo';

export const metadata = { title: 'Chef Haruo', description: 'Conheça a trajetória do Chef Anderson Haruo Yamaguchi: mais de três décadas de alta gastronomia, duas estrelas Michelin e o conceito Omakase Unlimited Experience.' };

export default function Chef() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json(migalhaLd('Chef Haruo', '/chef-haruo')) }} />
      <section className="chef-hero wrap" aria-labelledby="ch-t">
        <div className="chef-hero-txt">
          <p className="script">{chef.exibicao}</p>
          <h1 id="ch-t">A mão por trás de cada <em>experiência.</em></h1>
          <blockquote className="chef-frase">{chef.frase}</blockquote>
          {chef.descricao.map(t => <p key={t} className="chef-resumo">{t}</p>)}
          <ul className="selos">{chef.selos.map(x => <li key={x}>{x}</li>)}</ul>
        </div>
        <div className="chef-hero-img"><Image src={foto('chef')} alt={ALT.chef} width={800} height={800} sizes="(min-width:900px) 44vw, 92vw" priority /></div>
      </section>

      <section className="sec wrap" aria-labelledby="hist-t">
        <header className="sec-cab" data-reveal><p className="script">trajetória</p><h2 id="hist-t">Uma história de <em>dedicação</em></h2></header>
        <ol className="blocos">
          {chef.historia.map(([t, x]) => <li key={t} data-reveal><h3>{t}</h3><p>{x}</p></li>)}
        </ol>
      </section>

      <section className="faixa-vinho" aria-labelledby="tec-t">
        <div className="wrap">
          <header className="sec-cab" data-reveal><p className="script">domínio técnico</p><h2 id="tec-t">Técnica em cada <em>gesto</em></h2></header>
          <ul className="blocos tec">
            {chef.tecnicas.map(([t, x]) => <li key={t} data-reveal><h3>{t}</h3><p>{x}</p></li>)}
          </ul>
        </div>
      </section>

      <section className="sec wrap" aria-labelledby="rec-t">
        <header className="sec-cab" data-reveal><p className="script">reconhecimentos</p><h2 id="rec-t">Linha do <em>tempo</em></h2></header>
        <ol className="linha-tempo">
          {chef.linha.map(([a, x]) => <li key={a} data-reveal><time>{a}</time><p>{x}</p></li>)}
        </ol>
      </section>

      <section className="citacao" aria-label="Filosofia do chef">
        <div className="wrap"><blockquote data-reveal>“{chef.citacao}”<footer>{chef.exibicao}</footer></blockquote></div>
      </section>

      <BlocoReserva titulo="Viva a experiência conduzida pelo Chef Haruo." />
    </main>
  );
}
