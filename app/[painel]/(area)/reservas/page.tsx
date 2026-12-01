import { exigirLoja } from '@/lib/admin';
import { RESERVA, data } from '@/lib/conta';
import BotaoEnviar from '@/components/BotaoEnviar';
import { mudarReserva } from '../actions';

export const metadata = { title: 'Reservas' };

const PROXIMOS: Record<string, [string, string][]> = {
  pending: [['confirmed', 'Confirmar'], ['cancelled', 'Recusar']],
  confirmed: [['done', 'Compareceu'], ['no_show', 'Não compareceu'], ['cancelled', 'Cancelar']],
};

// Reservas de ontem em diante, em ordem de chegada. A Loja confirma, recusa e registra o comparecimento.
export default async function Reservas({ params }: { params: Promise<{ painel: string }> }) {
  const { supabase } = await exigirLoja((await params).painel);
  const { data: lista } = await supabase.from('reservations')
    .select('id, name, phone, reserved_at, party_size, notes, status, omakases(name)')
    .gte('reserved_at', new Date(Date.now() - 864e5).toISOString()).order('reserved_at').limit(200);
  return (
    <main>
      <header className="pg-cab wrap"><p className="script">painel</p><h1><em>Reservas</em></h1></header>
      <div className="wrap conta-caixa">
        {lista?.length ? (
          <ul className="res-lista">
            {lista.map(r => (
              <li key={r.id}>
                <b>{data(r.reserved_at)}</b> · {r.name} · {r.party_size} {r.party_size === 1 ? 'pessoa' : 'pessoas'} · <a href={`tel:${r.phone}`}>{r.phone}</a>
                {r.omakases ? ` · ${r.omakases.name}` : ''} · <b>{RESERVA[r.status] ?? r.status}</b>
                {r.notes && <p className="nota">{r.notes}</p>}
                <div>
                  {(PROXIMOS[r.status] ?? []).map(([para, rotulo]) => (
                    <form key={para} action={mudarReserva}><input type="hidden" name="id" value={r.id} /><input type="hidden" name="para" value={para} /><BotaoEnviar pendente="…" className="btn btn-o">{rotulo}</BotaoEnviar></form>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        ) : <p className="nota">Nenhuma reserva de ontem em diante.</p>}
      </div>
    </main>
  );
}
