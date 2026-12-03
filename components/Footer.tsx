import Link from 'next/link';
import Logo from './Logo';
import RodapeLinha from './RodapeLinha';
import { nav, nav2 } from './links';
import { info, wa, mapa } from '@/lib/info';
import { horariosLoja } from '@/lib/horarios';
import { unidades } from '@/lib/conteudo';

const sociais: [string, string, React.ReactNode][] = [
  ['Instagram', info.insta, <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.2" cy="6.8" r=".6" /></>],
  ['WhatsApp', wa(), <><path d="M3 21l1.6-4.8A8.5 8.5 0 1 1 8 19.5z" /><path d="M9 9c0 3 3 6 6 6l1.2-1.4-2-1-1 .6c-.8-.4-1.6-1.2-2-2l.6-1-1-2z" /></>],
  ['Como chegar', mapa, <><path d="M12 21s7-5.6 7-11a7 7 0 0 0-14 0c0 5.4 7 11 7 11z" /><circle cx="12" cy="10" r="2.6" /></>],
];

export default async function Footer() {
  const horarios = await horariosLoja();
  return (
    <footer>
      <div className="logo-s"><Logo size={96} /></div>
      <p className="fome"><span>Reserve</span> a sua noite</p>
      <div className="sociais">
        {sociais.map(([nome, href, d]) => (
          <a key={nome} href={href} aria-label={nome} target="_blank" rel="noopener noreferrer">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{d}</svg>
          </a>
        ))}
      </div>
      <nav className="nav1" aria-label="Rodapé">{[...nav, ...nav2].map(([t, h]) => <Link key={h} href={h}>{t}</Link>)}</nav>
      <div className="rod-info">
        <div><h2>{unidades.length > 1 ? 'Unidades' : 'Unidade'}</h2><p>{unidades.map(u => `OUE ${u.nome}`).join(' · ')}<br />{info.rua} · {info.bairro}</p></div>
        <div><h2>Horários</h2><p>{horarios.map(([d, h]) => <span key={d}>{d}: {h}<br /></span>)}</p></div>
        <div><h2>Contato</h2><p><a href={wa()} target="_blank" rel="noopener noreferrer">WhatsApp {info.fone}</a><br /><a href={info.insta} target="_blank" rel="noopener noreferrer">Instagram {info.instaUser}</a></p></div>
      </div>
      <RodapeLinha />
    </footer>
  );
}
