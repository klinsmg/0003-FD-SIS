'use client';
import { useEffect } from 'react';

// Hover em botão (.btn) ou link do menu (.desk a): pétalas de sakura vermelha.
// Cursor em cima: as pétalas surgem e ENCHEM o elemento, flutuando de leve. Cursor sai: vazam e caem em chuva;
// quanto mais tempo ficou em cima, mais pétalas e mais longa a queda.
//
// Física (pesquisa: pétala só girando no plano parece confete):
//  - TOMBO 3D: a pétala gira em eixos próprios (rotateX/rotateY), mostra a face, afina até a borda e reabre;
//  - o deslize lateral é ditado pelo próprio tombo (seno do ângulo), não por uma senoide independente;
//  - a velocidade vertical tende a uma velocidade terminal (cai devagar, não acelera como pedra);
//  - 3 camadas de profundidade: perto (maior, rápida, nítida), meio, longe (menor, lenta, translúcida e levemente desfocada);
//  - pétala com entalhe na ponta, em 3 tons de vermelho/rosa. Sai do ar em fade gradual.
// Só em ponteiro com hover (mouse); respeita "reduzir movimento".
const rnd = (a: number, b: number) => a + Math.random() * (b - a);
const pick = <T,>(a: T[]) => a[Math.floor(Math.random() * a.length)];
const ALVO = '.btn:not(:disabled):not([disabled]):not([data-faca]), .desk a';

const svg = (c1: string, c2: string, c3: string) => 'url("data:image/svg+xml,' + encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 16'><defs><linearGradient id='g' x1='.5' y1='0' x2='.5' y2='1'><stop offset='0' stop-color='${c1}'/><stop offset='.55' stop-color='${c2}'/><stop offset='1' stop-color='${c3}'/></linearGradient></defs><path fill='url(#g)' d='M10 15.5C2.5 12.8-.5 6 3.6 1.4 6.2-.3 8.4.9 10 4.2 11.6.9 13.8-.3 16.4 1.4 20.5 6 17.5 12.8 10 15.5Z'/></svg>`) + '")';
const TONS = [svg('#ff8a98', '#d62839', '#8f1220'), svg('#ff6f82', '#c81f33', '#7d0f1b'), svg('#ffa3ad', '#e0405a', '#a31a2b')];
// camadas de profundidade: [tamanho, vel. terminal px/s, opacidade, blur px]
const CAMADAS = [[1.35, 120, 1, .6], [1, 90, .88, 0], [.7, 62, .6, 1.2]] as const;

type Estado = { petalas: HTMLElement[]; r: DOMRect; t0: number; timer: number; menu: boolean; max: number };

export default function Petalas() {
  useEffect(() => {
    if (!matchMedia('(hover:hover)').matches || matchMedia('(prefers-reduced-motion:reduce)').matches) return;
    const camada = document.createElement('div');
    camada.setAttribute('aria-hidden', 'true');
    camada.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:90;overflow:hidden';
    document.body.appendChild(camada);
    const ativos = new Map<Element, Estado>();

    const nasce = (s: Estado) => {
      const { r, menu } = s;
      const [esc, , opa, blur] = pick(CAMADAS as unknown as number[][]);
      const t = rnd(11, menu ? 14 : 18) * esc;
      const p = document.createElement('i');
      const g = rnd(0, 360);
      p.style.cssText = `position:absolute;left:${r.left + rnd(4, r.width - 4) - t / 2}px;top:${r.top + rnd(3, r.height - 3)}px;width:${t}px;height:${t * .8}px;` +
        `background:${pick(TONS)} center/100% 100% no-repeat;opacity:0;transform:rotate(${g}deg);will-change:transform,opacity${blur ? `;filter:blur(${blur}px)` : ''}`;
      p.dataset.g = String(g); p.dataset.e = String(esc); p.dataset.o = String(opa);
      camada.appendChild(p);
      // surge macio e rápido; depois flutua de leve enquanto o cursor está em cima
      p.animate([{ opacity: 0, scale: '.4' }, { opacity: opa, scale: '1' }], { duration: 300, easing: 'cubic-bezier(.2,.7,.3,1)', fill: 'both' });
      p.animate([{ transform: `rotate(${g - 7}deg) translateY(-1.5px)` }, { transform: `rotate(${g + 7}deg) translateY(1.5px)` }],
        { duration: rnd(1300, 2200), direction: 'alternate', iterations: Infinity, easing: 'ease-in-out' });
      s.petalas.push(p);
    };

    const comeca = (el: Element) => {
      const r = el.getBoundingClientRect();
      const menu = el.closest('.desk') !== null;
      const s: Estado = { petalas: [], r, t0: performance.now(), timer: 0, menu, max: menu ? 8 : Math.round(Math.min(30, Math.max(14, r.width / 9))) };
      for (let i = 0; i < (menu ? 3 : 6); i++) nasce(s);
      s.timer = window.setInterval(() => {
        if (!el.isConnected) return solta(el);
        if (s.petalas.length < s.max) nasce(s);
      }, menu ? 90 : 50);
      ativos.set(el, s);
    };

    // Simula a queda e devolve keyframes densos (física leve, amostrada a ~28 quadros por petala)
    const queda = (esc: number, opa: number, menu: boolean, forca: number, g: number) => {
      const camadaVt = (CAMADAS.find(c => c[0] === esc) ?? CAMADAS[1])[1];
      const vT = camadaVt * (menu ? .8 : 1) * (.85 + forca * .3);
      const dur = rnd(2600, 4200) * (.8 + forca * .4);
      const N = 30, dt = dur / 1000 / N;
      const w = rnd(1.8, 3.4) * (Math.random() < .5 ? -1 : 1);       // vel. angular do tombo (rad/s)
      let th = rnd(0, 6.28), ph = rnd(0, 6.28), vy = 0, x = 0, y = 0;
      const vento = rnd(-22, 22), slip = rnd(26, 52) * esc;
      const kf: Keyframe[] = [];
      for (let k = 0; k <= N; k++) {
        const u = k / N;
        kf.push({
          offset: u,
          opacity: u < .38 ? opa : opa * Math.pow(1 - (u - .38) / .62, 1.7),       // sai do ar aos poucos
          transform: `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) perspective(300px) rotateX(${(Math.sin(th) * 52).toFixed(0)}deg) rotateY(${(Math.cos(ph) * 62).toFixed(0)}deg) rotateZ(${(g + Math.sin(th * .6) * 40).toFixed(0)}deg)`,
        });
        th += w * dt; ph += w * .7 * dt;
        vy += (vT * (menu ? .75 : 1) - vy) * Math.min(1, dt * 2.2);      // tende à velocidade terminal
        x += (vento + Math.sin(th) * slip) * dt;                         // deslize lateral ligado ao tombo
        y += vy * dt;
      }
      return { kf, dur };
    };

    const solta = (el: Element) => {
      const s = ativos.get(el);
      if (!s) return;
      ativos.delete(el);
      clearInterval(s.timer);
      const preso = Math.min(performance.now() - s.t0, 3000);
      const forca = .4 + preso / 3000 * .6;                              // 0.4 passada rápida … 1 ficou bastante
      const total = Math.max(3, Math.round(s.petalas.length * forca));
      s.petalas.forEach((p, i) => {
        const g = Number(p.dataset.g), esc = Number(p.dataset.e), opa = Number(p.dataset.o);
        const atual = getComputedStyle(p).opacity;
        p.getAnimations().forEach(a => a.cancel());
        p.style.scale = '1'; p.style.opacity = atual;
        if (i >= total) { p.animate([{ opacity: Number(atual) }, { opacity: 0 }], { duration: 450, fill: 'both' }).finished.then(() => p.remove()); return; }
        const { kf, dur } = queda(esc, opa, s.menu, forca, g);
        const a = p.animate(kf, { duration: dur, delay: rnd(0, 420) + i * 8, easing: 'linear', fill: 'both' });
        a.onfinish = () => p.remove();
      });
    };

    const over = (e: MouseEvent) => {
      const el = (e.target as Element).closest?.(ALVO);
      if (el && !ativos.has(el) && !el.contains(e.relatedTarget as Node)) comeca(el);
    };
    const out = (e: MouseEvent) => {
      const el = (e.target as Element).closest?.(ALVO);
      if (el && !el.contains(e.relatedTarget as Node)) solta(el);
    };
    document.addEventListener('mouseover', over);
    document.addEventListener('mouseout', out);
    return () => { document.removeEventListener('mouseover', over); document.removeEventListener('mouseout', out); ativos.forEach(s => clearInterval(s.timer)); camada.remove(); };
  }, []);
  return null;
}
