import Image from 'next/image';
import Link from 'next/link';
import VideoFundo from './VideoFundo';
import type { Omakase } from '@/lib/conteudo';
import { bebidas, depoimentos } from '@/lib/conteudo';
import { ALT, foto } from '@/lib/alt';
import { wa } from '@/lib/info';

const reais = (n: number) => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });

// Fundo de hero: imagem sempre (fallback e celular); o vídeo só entra quando houver arquivo (lib/conteudo.ts > videos) e nunca no celular.
export function Cinema({ img, video, prioridade = false, qualidade = 85 }: { img: keyof typeof ALT; video?: string | null; prioridade?: boolean; qualidade?: number }) {
  return (
    <div className="cinema">
      <Image src={foto(img)} alt={ALT[img]} fill sizes="100vw" quality={qualidade} priority={prioridade} />
      {video && <VideoFundo src={video} />}
      <div className="cinema-veu" />
    </div>
  );
}

export function CardsOmakase({ lista, detalhado = false }: { lista: Omakase[]; detalhado?: boolean }) {
  return (
    <ul className={`omk${detalhado ? ' omk-det' : ''}`}>
      {lista.map(o => (
        <li key={o.id} id={detalhado ? o.slug : undefined} className={`omk-card${o.destaque ? ' destaque' : ''}`} data-reveal>
          <div className="omk-img"><Image src={foto(o.img)} alt={ALT[o.img]} width={800} height={600} sizes="(min-width:900px) 30vw, 92vw" /></div>
          <div className="omk-corpo">
            {o.destaque && <p className="omk-selo">Exclusivo</p>}
            <h3>{o.nome}</h3>
            <p className="omk-preco">{reais(o.preco)} <small>por pessoa</small></p>
            <p>{detalhado ? o.descricao : o.curta}</p>
            <ul>{o.diferenciais.map(x => <li key={x}>{x}</li>)}</ul>
            <Link className={o.destaque ? 'btn btn-p' : 'btn btn-o'} href={`/reserva?omakase=${o.id}`} aria-label={`Reservar ${o.nome}`}>Reservar</Link>
          </div>
        </li>
      ))}
    </ul>
  );
}

export function Bebidas({ titulo = 'Cada prato, a sua taça' }: { titulo?: string }) {
  return (
    <section className="sec wrap" id="bebidas" aria-labelledby="beb-t">
      <header className="sec-cab" data-reveal>
        <p className="script">carta de bebidas</p>
        <h2 id="beb-t">{titulo}</h2>
        <p>Champagnes, vinhos, saquês e drinks autorais para acompanhar o omakase.</p>
      </header>
      <div className="beb">
        {bebidas.map(([t, itens]) => (
          <div key={t} data-reveal><h3>{t}</h3><ul>{itens.map(i => <li key={i}>{i}</li>)}</ul></div>
        ))}
      </div>
      <p className="centro"><a className="btn btn-o" href={wa('Olá! Gostaria de ver a carta completa e receber uma recomendação do sommelier.')} target="_blank" rel="noopener noreferrer">Solicitar recomendação do sommelier</a></p>
    </section>
  );
}

export function Depoimentos() {
  return (
    <section className="sec wrap" aria-labelledby="dep-t">
      <header className="sec-cab" data-reveal><p className="script">quem já viveu</p><h2 id="dep-t">Noites para <em>lembrar</em></h2></header>
      <ul className="deps">
        {depoimentos.map(d => (
          <li key={d.texto} data-reveal>
            <blockquote>“{d.texto}”</blockquote>
            <p><b>{d.quem}</b> · {d.ocasiao}{d.exemplo && <small> (depoimento ilustrativo)</small>}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function BlocoReserva({ titulo = <>A sua mesa <em>já espera.</em></>, texto = 'Luz baixa, música ao vivo e o chef conduzindo cada tempo. Você escolhe a noite; o resto é com a gente.' }: { titulo?: React.ReactNode; texto?: string }) {
  return (
    <section className="bloco-final" aria-labelledby="fim-t">
      <Image className="bf-foto" src={foto('hero')} alt="" fill sizes="100vw" />
      <div className="wrap" data-reveal>
        <p className="script">reservas</p>
        <h2 id="fim-t">{titulo}</h2>
        <p className="bf-texto">{texto}</p>
        <div className="bf-acoes">
          <Link className="btn btn-p" href="/reserva">Reservar minha mesa</Link>
          <a className="btn btn-o" href={wa('Olá! Gostaria de reservar uma mesa no OUE Sushi.')} target="_blank" rel="noopener noreferrer">Falar no WhatsApp</a>
        </div>
        <p className="bf-eventos">Vai celebrar com um grupo? <Link href="/eventos">Conheça os eventos</Link></p>
      </div>
    </section>
  );
}

export function Topo({ eyebrow, titulo, texto }: { eyebrow: string; titulo: React.ReactNode; texto?: React.ReactNode }) {
  return (
    <header className="pg-cab wrap">
      <p className="script">{eyebrow}</p>
      <h1>{titulo}</h1>
      {texto && <p>{texto}</p>}
    </header>
  );
}
