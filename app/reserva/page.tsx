import Link from 'next/link';
import FluxoReserva from '@/components/FluxoReserva';
import { Topo } from '@/components/Secoes';
import { linhasHorario, horariosLoja } from '@/lib/horarios';
import { omakasesSite, temBanco } from '@/lib/publico';
import { usuarioAtual } from '@/lib/supabase/server';
import { faqReserva, HORARIO_PADRAO } from '@/lib/conteudo';
import { wa } from '@/lib/info';
import { json, migalhaLd } from '@/lib/seo';

export const metadata = { title: 'Reservas', description: 'Reserve sua mesa no OUE Sushi: escolha o omakase, a data, o horário e o número de pessoas.' };
const dia = (soma: number) => new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Sao_Paulo' }).format(new Date(Date.now() + soma * 864e5));

export default async function Reserva({ searchParams }: { searchParams: Promise<{ omakase?: string }> }) {
  const { omakase } = await searchParams;
  const [linhas, horarios, menu] = await Promise.all([linhasHorario(), horariosLoja(), omakasesSite()]);
  const user = temBanco() ? (await usuarioAtual()).user : null;
  const inicial = menu.find(o => String(o.id) === omakase)?.id ?? menu.find(o => o.destaque)?.id ?? menu[0].id;
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json(migalhaLd('Reservas', '/reserva')) }} />
      <Topo eyebrow="reservas" titulo={<>Reserve a sua <em>noite</em></>} texto={<>A reserva fica pendente até a nossa equipe confirmar. Acompanhe em <Link href="/conta">Minha conta</Link>.</>} />
      <div className="wrap reserva-grid">
        {!temBanco() ? (
          <p className="nota" role="status">A reserva pelo site está indisponível neste momento. Reserve pelo <a href={wa('Olá! Quero reservar uma mesa no OUE Sushi.')} target="_blank" rel="noopener noreferrer">WhatsApp</a>.</p>
        ) : (
          <FluxoReserva omakases={menu} linhas={linhas ?? HORARIO_PADRAO} inicial={inicial} logado={!!user} nomeConta='' email={user?.email ?? ''} max={dia(59)} />
        )}
        <aside aria-label="Informações de confiança">
          <h2>Bom saber</h2>
          <ul className="canais">
            {horarios.map(([d, h]) => <li key={d}><b>{d}</b><span>{h}</span></li>)}
            <li><b>Confirmação</b><span>pela equipe, em Minha conta</span></li>
            <li><b>Pagamento</b><span>no restaurante</span></li>
            <li><b>Mais de 20 pessoas</b><Link href="/eventos">Solicitar proposta</Link></li>
          </ul>
        </aside>
      </div>

      <section className="sec wrap faq" aria-labelledby="faq-t">
        <header className="sec-cab"><h2 id="faq-t">Perguntas <em>frequentes</em></h2></header>
        {faqReserva.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
      </section>
      <section className="sec wrap" aria-label="Fale com a gente"><p className="centro">Ainda com dúvidas? <Link className="btn btn-o" href="/contato">Fale com a nossa equipe</Link></p></section>
    </main>
  );
}
