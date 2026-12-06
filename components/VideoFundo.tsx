'use client';
import { useEffect, useState } from 'react';

// Vídeo de fundo só em tela larga, sem "economizar dados" e sem "reduzir movimento".
// No celular o <video> nem entra na página: display:none não impede o download, então o arquivo (~740 KB) seria baixado à toa.
export default function VideoFundo({ src, poster }: { src: string; poster: string }) {
  const [ok, setOk] = useState(false);
  useEffect(() => {
    const c = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    setOk(matchMedia('(min-width:900px)').matches && !matchMedia('(prefers-reduced-motion:reduce)').matches && !c?.saveData);
  }, []);
  return ok ? <video className="cinema-v" autoPlay muted loop playsInline preload="auto" poster={poster} aria-hidden="true"><source src={src} type="video/mp4" /></video> : null;
}
