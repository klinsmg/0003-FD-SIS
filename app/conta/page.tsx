import Link from 'next/link';
import { redirect } from 'next/navigation';
import { usuarioAtual } from '@/lib/supabase/server';
import { RESERVA, data, reais } from '@/lib/conta';
import { entregasAtivas } from '@/lib/publico';
import { cancelarReserva } from '@/app/reserva/actions';
import BotaoEnviar from '@/components/BotaoEnviar';

// Resumo do cliente: reservas (com cancelamento) e, com as entregas ligadas, os últimos pedidos.
export default async function Conta({ searchParams }: { searchParams: Promise<{ reservado?: string }> }) {
  const { reservado } = await searchParams;
  const { supabase, user } = await usuarioAtual();
  if (!user) redirect('/login');
  const entregas = await entregasAtivas();

  // Filtra pelo dono: o RLS deixa o admin ler todos, e aqui é a área pessoal.
  const [{ data: perfil }, { data: reservas }, pedidos] = await Promise.all([
    supabase.from('profiles').select('full_name, phone').eq('id', user.id).maybeSingle(),
    supabase.from('reservations').select('id, reserved_at, party_size, status, omakases(name)').eq('user_id', user.id).order('reserved_at', { ascending: false }).limit(10),
    entregas ? supabase.from('orders').select('id, order_number, total_cents, created_at').eq('user_id', user.id).order('created_at', { ascending: false }).limit(5).then(r => r.data) : null,
  ]);
  const agora = Date.now();

  return (
    <main>
      <header className="pg-cab wrap">
        <p className="script">sua conta</p>
        <h1>Olá, <em>{perfil?.full_name ?? 'cliente'}</em></h1>
      </header>
      <div className="wrap conta-caixa">
        {reservado && <p className="nota" role="status">Reserva enviada. Ela fica pendente até a casa confirmar.</p>}
        <ul className="canais">
          <li><b>E-mail</b><span>{user.email}</span></li>
          <li><b>Telefone</b><span>{perfil?.phone ?? 'Não informado'}</span></li>
        </ul>
        <p className="nota"><Link href="/conta/configuracoes">Editar perfil e segurança</Link></p>

        <h2 className="conta-tit">Minhas reservas</h2>
        {reservas?.length ? (
          <ul className="res-lista">
            {reservas.map(r => (
              <li key={r.id}>
                <b>{data(r.reserved_at)}</b> · {r.party_size} {r.party_size === 1 ? 'pessoa' : 'pessoas'}{r.omakases ? ` · ${r.omakases.name}` : ''} · {RESERVA[r.status] ?? r.status}
                {['pending', 'confirmed'].includes(r.status) && new Date(r.reserved_at).getTime() > agora && (
                  <form action={cancelarReserva}><input type="hidden" name="id" value={r.id} /><BotaoEnviar pendente="Cancelando…" className="btn btn-o">Cancelar reserva</BotaoEnviar></form>
                )}
              </li>
            ))}
          </ul>
        ) : <p className="nota">Você ainda não tem reservas.</p>}
        <p><Link className="btn btn-p" href="/reserva">Reservar mesa</Link></p>

        {entregas && (
          <>
            <h2 className="conta-tit">Últimos pedidos</h2>
            {pedidos?.length ? (
              <ul className="ped-lista">
                {pedidos.map(p => (
                  <li key={p.id}><Link href={`/pedido/${p.id}`}><b>Pedido #{p.order_number}</b><span className="val">{reais(p.total_cents)}</span><small>{data(p.created_at)}</small></Link></li>
                ))}
              </ul>
            ) : <p className="nota">Nenhum pedido. <Link href="/cardapio">Ver o delivery</Link></p>}
          </>
        )}
      </div>
    </main>
  );
}
