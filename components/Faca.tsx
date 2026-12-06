'use client';
import { useEffect } from 'react';

// CTA do chef ([data-faca]): uma série de golpes rápidos (katana) fatia o botão, os cacos
// se separam, caem e somem. Ao tirar o mouse, voltam do ar e o botão se regenera.
type P = [number, number];
type E = { t: number[]; layer: HTMLElement; anims: Animation[]; flut: Animation[] };

// divide um polígono convexo pela reta (ponto p, direção d)
const corta = (poly: P[], p: P, d: P): P[][] => {
  const s = (q: P) => d[0] * (q[1] - p[1]) - d[1] * (q[0] - p[0]);
  const a: P[] = [], b: P[] = [];
  poly.forEach((q, i) => {
    const r = poly[(i + 1) % poly.length], sq = s(q), sr = s(r);
    (sq >= 0 ? a : b).push(q);
    if (sq * sr < 0) { const t = sq / (sq - sr), x: P = [q[0] + (r[0] - q[0]) * t, q[1] + (r[1] - q[1]) * t]; a.push(x); b.push(x); }
  });
  return [a, b].filter(x => x.length >= 3);
};

const GOLPE = 75; // ms entre golpes
const rnd = (a: number, b: number) => a + Math.random() * (b - a);

export default function Faca() {
  useEffect(() => {
    if (!matchMedia('(hover:hover)').matches || matchMedia('(prefers-reduced-motion:reduce)').matches) return;
    const est = new Map<Element, E>();

    const limpa = (el: Element) => {
      const s = est.get(el);
      if (!s) return;
      s.t.forEach(clearTimeout); s.anims.concat(s.flut).forEach(a => a.cancel()); s.layer.remove();
      (el as HTMLElement).style.opacity = '';
      est.delete(el);
    };

    const entra = (el: HTMLElement) => {
      limpa(el);
      est.forEach((_, k) => { if (!k.isConnected) limpa(k); });
      const r = el.getBoundingClientRect(), W = r.width, H = r.height;
      const layer = document.createElement('div');
      layer.setAttribute('aria-hidden', 'true');
      layer.style.cssText = `position:absolute;left:${r.left + scrollX}px;top:${r.top + scrollY}px;width:${W}px;height:${H}px;z-index:90;pointer-events:none`;
      document.body.append(layer);
      const s: E = { t: [], layer, anims: [], flut: [] };
      est.set(el, s);

      // 4 cortes em ângulos variados, todos passando perto do centro
      const cortes = [-34, 26, -6, 64].map(g => {
        const a = (g + rnd(-8, 8)) * Math.PI / 180;
        return { a, p: [W * rnd(.28, .72), H * rnd(.3, .7)] as P, d: [Math.cos(a), Math.sin(a)] as P };
      });

      // golpes: lâmina branca que varre a linha do corte (alterna o sentido)
      const L = Math.hypot(W, H) + 60;
      cortes.forEach((c, i) => s.t.push(window.setTimeout(() => {
        const b = document.createElement('i');
        b.style.cssText = `position:absolute;left:${c.p[0] - L / 2}px;top:${c.p[1] - 1.5}px;width:${L}px;height:3px;border-radius:2px;transform:rotate(${c.a}rad);background:linear-gradient(90deg,transparent,#fff 14%,#ffe3e6 86%,transparent);box-shadow:0 0 6px 1px #fff9,0 0 16px 3px #e0405a`;
        layer.append(b);
        const [de, ate] = i % 2 ? ['inset(0 0 0 100%)', 'inset(0 0 0 0)'] : ['inset(0 100% 0 0)', 'inset(0 0 0 0)'];
        b.animate([{ clipPath: de, opacity: 1 }, { clipPath: ate, opacity: 1, offset: .3 }, { clipPath: ate, opacity: 0 }], { duration: 300, easing: 'ease-out' }).finished.then(() => b.remove(), () => {});
      }, i * GOLPE)));

      // depois do último golpe: o botão se despedaça
      s.t.push(window.setTimeout(() => {
        const cs = getComputedStyle(el);
        let polys: P[][] = [[[0, 0], [W, 0], [W, H], [0, H]]];
        cortes.forEach(c => { polys = polys.flatMap(p => corta(p, c.p, c.d)); });
        polys.forEach(poly => {
          const cx = poly.reduce((t, q) => t + q[0], 0) / poly.length, cy = poly.reduce((t, q) => t + q[1], 0) / poly.length;
          const vx = cx - W / 2, vy = cy - H / 2, n = Math.hypot(vx, vy) || 1;
          const dx = vx / n * rnd(9, 18) + rnd(-4, 4), dy = vy / n * rnd(6, 12) + rnd(-3, 3);
          const rot = rnd(-6, 6);
          const k = el.cloneNode(true) as HTMLElement;
          ['href', 'id', 'data-faca'].forEach(x => k.removeAttribute(x));
          k.setAttribute('aria-hidden', 'true'); k.tabIndex = -1;
          k.style.cssText = `position:absolute;left:0;top:0;margin:0;width:${W}px;height:${H}px;box-sizing:border-box;transition:none;pointer-events:none;opacity:1;` +
            `background:${cs.background};border-color:${cs.borderColor};color:${cs.color};box-shadow:${cs.boxShadow};` +
            `clip-path:polygon(${poly.map(q => `${q[0]}px ${q[1]}px`).join(',')});transform-origin:${cx}px ${cy}px`;
          layer.append(k);
          s.anims.push(k.animate([
            { transform: 'none' },
            { transform: `translate(${dx * .2}px,${dy * .2}px) rotate(${rot * .08}deg)`, offset: .16, easing: 'cubic-bezier(.4,0,.8,.6)' },
            { transform: `translate(${dx}px,${dy}px) rotate(${rot}deg)` },
          ], { duration: rnd(700, 900), delay: rnd(0, 70), easing: 'cubic-bezier(.2,.6,.4,1)', fill: 'forwards' }));
          // depois de separados, os cacos vagam ao redor sem perder a leitura
          s.flut.push(k.animate([{ translate: '0 0', rotate: '0deg' }, { translate: `${rnd(-6, 6)}px ${rnd(-6, 6)}px`, rotate: `${rnd(-4, 4)}deg` }],
            { duration: rnd(1800, 3000), delay: 900, direction: 'alternate', iterations: Infinity, easing: 'ease-in-out', fill: 'backwards' }));
        });
        el.style.opacity = '0';
      }, cortes.length * GOLPE + 40));
    };

    const sai = (el: HTMLElement) => {
      const s = est.get(el);
      if (!s) return;
      s.t.forEach(clearTimeout);
      if (!s.anims.length) { setTimeout(() => s.layer.remove(), 320); est.delete(el); return; } // saiu antes de quebrar
      // regeneração: os cacos voltam, remontam e o botão acende de leve
      s.flut.forEach(a => a.cancel());
      s.anims.forEach(a => { a.playbackRate = -1.5; a.play(); });
      Promise.all(s.anims.map(a => a.finished)).then(() => {
        if (est.get(el) !== s) return;
        limpa(el);
        el.animate([{ filter: 'brightness(1.9)' }, { filter: 'none' }], { duration: 480, easing: 'ease-out' });
      }, () => {});
    };

    const alvo = (e: MouseEvent) => {
      const el = (e.target as Element).closest?.('[data-faca]') as HTMLElement | null;
      return el && !el.contains(e.relatedTarget as Node) ? el : null;
    };
    const over = (e: MouseEvent) => { const el = alvo(e); if (el) entra(el); };
    const out = (e: MouseEvent) => { const el = alvo(e); if (el) sai(el); };
    const clique = (e: MouseEvent) => { const el = (e.target as Element).closest?.('[data-faca]'); if (el) limpa(el); };
    document.addEventListener('mouseover', over);
    document.addEventListener('mouseout', out);
    document.addEventListener('click', clique);
    return () => {
      document.removeEventListener('mouseover', over); document.removeEventListener('mouseout', out); document.removeEventListener('click', clique);
      [...est.keys()].forEach(limpa);
    };
  }, []);
  return null;
}
