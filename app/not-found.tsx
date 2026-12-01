import Image from 'next/image';
import Link from 'next/link';
import Logo from '@/components/Logo';

export const metadata = { title: 'Página não encontrada' };

// 404: mesma linguagem das heroes (fundo escuro com brilho, foto que se dissolve), com saídas claras para o resto do site.
export default function NotFound() {
  return (
    <main className="nf">
      {/* sem o cabeçalho do site: só a logo, centralizada no topo */}
      <Link className="nf-logo" href="/" aria-label="OUE Sushi, início"><Logo size={72} priority /></Link>
      <div className="nf-txt">
        <p className="script">ops, essa página não está no menu</p>
        <p className="nf-num" aria-hidden="true">404</p>
        <h1>Página não <em>encontrada</em></h1>
        <p className="nf-sub">O endereço que você abriu não existe ou foi movido. Que tal voltar para o início ou reservar sua mesa?</p>
        <div className="nf-acoes">
          <Link className="btn btn-p" href="/">Voltar ao início</Link>
          <Link className="btn btn-o" href="/reserva">Reservar mesa</Link>
        </div>
      </div>
      <div className="nf-img" aria-hidden="true">
        <Image src="/img/oue/vieira.webp" alt="" width={1000} height={1250} sizes="(min-width:900px) 50vw, 0px" quality={85} />
      </div>
    </main>
  );
}
