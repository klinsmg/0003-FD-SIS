import Link from 'next/link';
import LimparReserva from '@/components/LimparReserva';

export const metadata = { title: 'Reserva recebida', robots: { index: false, follow: false } };

export default async function Confirmada({ searchParams }: { searchParams: Promise<{ codigo?: string }> }) {
  const { codigo } = await searchParams;
  const c = /^[0-9A-F]{8}$/.test(codigo ?? '') ? codigo : null;
  return (
    <main>
      <LimparReserva />
      <header className="pg-cab wrap">
        <p className="script">reserva recebida</p>
        <h1>Obrigado, <em>até breve</em></h1>
        {c && <p className="codigo">Código da reserva <b>{c}</b></p>}
        <p>Sua reserva está pendente até a nossa equipe confirmar. Acompanhe o status em Minha conta.</p>
        <div className="flex flex-wrap gap-3 justify-center mt-[26px]">
          <Link className="btn btn-p" href="/conta">Ver minhas reservas</Link>
          <Link className="btn btn-o" href="/">Voltar ao início</Link>
        </div>
      </header>
    </main>
  );
}
