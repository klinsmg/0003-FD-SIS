import Link from 'next/link';
import FormSite from '@/components/FormSite';
import Mapa from '@/components/Mapa';
import { Topo } from '@/components/Secoes';
import { horariosLoja } from '@/lib/horarios';
import { info, wa, mapa } from '@/lib/info';
import { unidades } from '@/lib/conteudo';
import { migalhaLd, json } from '@/lib/seo';

export const metadata = { title: 'Contato', description: 'Fale com o OUE Sushi pelo WhatsApp, telefone, e-mail ou Instagram, ou envie uma mensagem. Endereço, horários e mapa em Alphaville, Barueri-SP.' };

export default async function Contato() {
  const horarios = await horariosLoja();
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json(migalhaLd('Contato', '/contato')) }} />
      <Topo eyebrow="contato" titulo={<>Fale com a <em>gente</em></>} texto={<>Dúvidas, elogios ou eventos: escolha o canal. Para reservar uma mesa, use a <Link href="/reserva">página de reservas</Link>.</>} />
      <div className="wrap contato-grid">
        <div>
          <h2>Canais diretos</h2>
          <ul className="canais">
            <li><b>WhatsApp</b><a href={wa()} target="_blank" rel="noopener noreferrer">{info.fone}</a></li>
            <li><b>Telefone</b><a href={`tel:+${info.wa}`}>{info.fone}</a></li>
            <li><b>E-mail</b><span>use o formulário abaixo</span></li>
            <li><b>Instagram</b><a href={info.insta} target="_blank" rel="noopener noreferrer">{info.instaUser}</a></li>
            <li><b>{unidades.length > 1 ? 'Unidades' : 'Unidade'}</b><Link href="/unidades">{unidades.map(u => u.nome).join(', ')}</Link></li>
          </ul>
          <h2 className="h-form">Envie uma mensagem</h2>
          <FormSite tipo="contato" id="c" />
        </div>
        <div>
          <h2>Localização</h2>
          <address><a href={mapa} target="_blank" rel="noopener noreferrer">{info.rua}<br />{info.bairro}</a></address>
          <Mapa />
          <ul className="canais">{horarios.map(([d, h]) => <li key={d}><b>{d}</b><span>{h}</span></li>)}</ul>
        </div>
      </div>
      <section className="sec wrap bloco-evento" aria-labelledby="ev-c"><div data-reveal>
        <p className="script">eventos</p><h2 id="ev-c">Planeje a sua <em>celebração</em></h2>
        <p>Aniversários, jantares corporativos e encontros privados. Envie os dados e receba uma proposta.</p>
        <Link className="btn btn-p" href="/eventos#proposta">Solicitar proposta para eventos</Link>
      </div></section>
    </main>
  );
}
