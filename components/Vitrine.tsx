'use client';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { ALT, foto } from '@/lib/alt';

// Vitrine de pratos: deriva contínua em laço + arraste com balanço (mecânica dos depoimentos do projeto Royal English,
// portada sem GSAP). O prato do centro cresce e acende; os vizinhos recuam. A rolagem vertical da página não mexe nela.
// Roda mesmo com "reduzir movimento" (pedido do cliente).
const pratos: (keyof typeof ALT)[] = [
  'prato-tostado', 'prato-sashimi', 'prato-atum', 'prato-hot', 'prato-lagosta', 'prato-vieiras',
  'prato-salmao', 'prato-croquetes', 'prato-ikura', 'prato-espetinhos', 'prato-crocante',
];

const mod = (v: number, m: number) => ((v % m) + m) % m;

export default function Vitrine() {
  const ref = useRef<HTMLDivElement>(null);
  const [usou, setUsou] = useState(false);

  useEffect(() => {
    const area = ref.current!;
    const cards = [...area.querySelectorAll('li')];
    let W = 0, w = 0, passo = 0, E = 0, y = 1.4;
    let l = 0, vel = .5, vis = false, sobre = false, raf = 0, antes = 0;
    let toque: { x: number; y: number; l: number; arrastando: boolean } | null = null;
    const v = [0, 0, 0];

    // posição de `l` que deixa o card i bem no centro
    const centro = (i: number) => i * passo + w / 2 - W / 2;
    const layout = () => {
      const i = passo ? Math.round((l - centro(0)) / passo) : 0;
      y = innerWidth < 768 ? 2 : 1.4;
      W = area.clientWidth;
      w = cards[0].offsetWidth;
      passo = cards[1].offsetLeft - cards[0].offsetLeft;
      E = passo * cards.length; // laço fecha com o mesmo espaço entre o último e o primeiro
      l = centro(i);
      v.fill(l);
    };
    const render = () => {
      const u = (v[0] - l) * .03;
      const balanco = Math.sign(u) * 3 * (1 - Math.exp(-Math.abs(u) / 6));
      cards.forEach((el, i) => {
        // pos = borda esquerda do card na tela, sempre em [-w, E - w)
        const pos = mod(i * passo - v[i % 3] + w, E) - w;
        const d = Math.min(1, Math.abs(pos + w / 2 - W / 2) / (passo * 1.25));
        el.style.transform = `translate3d(${pos - i * passo}px,0,0) scale(${1 - .13 * d}) rotate(${balanco}deg)`;
        el.style.opacity = String(1 - .55 * d);
      });
    };
    const tick = (agora: number) => {
      const k = Math.min((agora - (antes || agora)) / 16.67, 3);
      antes = agora;
      vel += ((sobre || toque ? 0 : .5) - vel) * Math.min(.08 * k, 1); // para com calma sob o cursor
      l += vel * k;
      [.09, .1, .11].forEach((f, i) => { v[i] += (l - v[i]) * Math.min(f * k, 1); });
      render();
      raf = requestAnimationFrame(tick);
    };

    // só anima enquanto a vitrine está na tela
    const io = new IntersectionObserver(([e]) => {
      vis = e.isIntersecting;
      cancelAnimationFrame(raf);
      antes = 0;
      if (vis) raf = requestAnimationFrame(tick);
    });

    let t = 0;
    const redim = () => { clearTimeout(t); t = window.setTimeout(() => { layout(); render(); }, 150); };
    const entra = (e: PointerEvent) => { if (e.pointerType === 'mouse') sobre = true; };
    const sai = () => { sobre = false; };
    const pega = (e: PointerEvent) => { toque = { x: e.clientX, y: e.clientY, l, arrastando: false }; };
    const move = (e: PointerEvent) => {
      if (!toque) return;
      const dx = e.clientX - toque.x, dy = e.clientY - toque.y;
      // só vira arraste se o gesto for claramente horizontal: quem está rolando a página não move a vitrine
      if (!toque.arrastando) {
        if (Math.abs(dx) < 8 || Math.abs(dx) < Math.abs(dy)) return;
        toque.arrastando = true;
        setUsou(true);
      }
      l = toque.l - dx * y;
    };
    const solta = () => {
      if (toque?.arrastando) l = centro(Math.round((l - centro(0)) / passo));
      toque = null;
    };
    const tecla = (e: KeyboardEvent) => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      e.preventDefault();
      setUsou(true);
      l = centro(Math.round((l - centro(0)) / passo) + (e.key === 'ArrowRight' ? 1 : -1));
    };

    layout();
    l = centro(0);
    v.fill(l);
    render();
    io.observe(area);
    area.addEventListener('pointerenter', entra);
    area.addEventListener('pointerleave', sai);
    area.addEventListener('pointerdown', pega);
    area.addEventListener('keydown', tecla);
    addEventListener('pointermove', move);
    addEventListener('pointerup', solta);
    addEventListener('pointercancel', solta);
    addEventListener('resize', redim);
    return () => {
      cancelAnimationFrame(raf); clearTimeout(t); io.disconnect();
      area.removeEventListener('pointerenter', entra); area.removeEventListener('pointerleave', sai);
      area.removeEventListener('pointerdown', pega); area.removeEventListener('keydown', tecla);
      removeEventListener('pointermove', move); removeEventListener('pointerup', solta); removeEventListener('pointercancel', solta);
      removeEventListener('resize', redim);
    };
  }, []);

  return (
    <>
      <div className="vitrine" ref={ref} tabIndex={0} role="region" aria-label="Pratos da casa: arraste ou use as setas para o lado">
        <ul>
          {pratos.map(k => <li key={k}><Image src={foto(k)} alt={ALT[k]} width={900} height={1125} sizes="(min-width:900px) 460px, 76vw" draggable={false} /></li>)}
        </ul>
      </div>
      <p className={`vit-dica${usou ? ' usada' : ''}`} aria-hidden="true">
        <i>←</i><span className="t">Deslize para o lado</span><span className="m">Arraste para o lado, pouse para apreciar</span><i>→</i>
      </p>
    </>
  );
}
