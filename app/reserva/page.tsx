import Link from 'next/link';
import BotaoEnviar from '@/components/BotaoEnviar';
import { usuarioAtual } from '@/lib/supabase/server';
import { horariosLoja } from '@/lib/horarios';
import { omakases, temBanco } from '@/lib/publico';
import { wa } from '@/lib/info';
import { json, migalhaLd } from '@/lib/seo';
import { reservar } from './actions';

export const metadata = { title: 'Reservar mesa', description: 'Reserve sua mesa no OUE Sushi, em Alphaville: escolha o dia, o horário, o número de pessoas e o omakase.' };

const ERROS: Record<string, string> = {
  invalid_date: 'Escolha um horário com pelo menos 1 hora de antecedência e no máximo 60 dias à frente.',
  closed_at_time: 'A casa não atende nesse dia e horário. Confira os horários abaixo.',
  too_many_reservations: 'Você já tem 3 reservas em aberto. Cancele uma em Minha conta para fazer outra.',
  invalid_reservation: 'Confira nome, telefone com DDD, data, hora e número de pessoas (até 20).',
  falha: 'Não foi possível reservar agora. Tente novamente ou fale pelo WhatsApp.',
};
const dia = (soma: number) => new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Sao_Paulo' }).format(new Date(Date.now() + soma * 864e5));

export default async function Reserva({ searchParams }: { searchParams: Promise<{ erro?: string; omakase?: string }> }) {
  const { erro, omakase } = await searchParams;
  const [horarios, menu] = await Promise.all([horariosLoja(), omakases()]);
  const user = temBanco() ? (await usuarioAtual()).user : null;
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json(migalhaLd('Reservar mesa', '/reserva')) }} />
      <header className="pg-cab wrap">
        <p className="script">reserva</p>
        <h1>Reserve sua <em>mesa</em></h1>
        <p>A reserva fica pendente até a casa confirmar. Acompanhe em <Link href="/conta">Minha conta</Link>.</p>
      </header>
      <div className="wrap contato-grid">
        <div>
          {erro && ERROS[erro] && <p className="nota" role="alert">{ERROS[erro]}</p>}
          {!temBanco() ? (
            <p className="nota" role="status">A reserva pelo site está indisponível neste momento. Reserve pelo <a href={wa('Olá! Quero reservar uma mesa no OUE Sushi.')} target="_blank" rel="noopener noreferrer">WhatsApp</a>.</p>
          ) : (
            <form className="form" action={reservar}>
              <label htmlFor="r-nome">Nome</label>
              <input id="r-nome" name="nome" autoComplete="name" maxLength={60} required />
              <label htmlFor="r-fone">Telefone com DDD</label>
              <input id="r-fone" name="fone" type="tel" autoComplete="tel" maxLength={20} required placeholder="(11) 90000-0000" />
              <label htmlFor="r-data">Data</label>
              <input id="r-data" name="data" type="date" required min={dia(0)} max={dia(59)} />
              <label htmlFor="r-hora">Horário</label>
              <input id="r-hora" name="hora" type="time" required step={900} />
              <label htmlFor="r-pessoas">Pessoas</label>
              <input id="r-pessoas" name="pessoas" type="number" min={1} max={20} defaultValue={2} required />
              <label htmlFor="r-omk">Omakase (opcional)</label>
              <select id="r-omk" name="omakase" defaultValue={menu.some(o => String(o.id) === omakase) ? omakase : ''}>
                <option value="">Decido na mesa</option>
                {menu.map(o => <option key={o.id} value={o.id}>{o.name}</option>)}
              </select>
              <label htmlFor="r-obs">Observações</label>
              <textarea id="r-obs" name="obs" maxLength={300} placeholder="Ex.: aniversário, alergia a frutos do mar, cadeira infantil." />
              <BotaoEnviar pendente="Reservando…">{user ? 'Reservar mesa' : 'Entrar com Google e reservar'}</BotaoEnviar>
              {!user && <p className="nota">Para reservar é preciso <Link href="/login">entrar na sua conta</Link>. Entre antes de preencher.</p>}
            </form>
          )}
        </div>
        <ul className="canais">
          {horarios.map(([d, h]) => <li key={d}><b>{d}</b><span>{h}</span></li>)}
          <li><b>Mais de 20 pessoas ou eventos</b><a href={wa('Olá! Quero informações sobre reserva para evento.')} target="_blank" rel="noopener noreferrer">Fale pelo WhatsApp</a></li>
        </ul>
      </div>
    </main>
  );
}
