'use client';
import { useEffect, useState } from 'react';

// Vídeo de fundo em qualquer tela (celular inclusive, são ~740 KB), sem "economizar dados" e sem "reduzir movimento".
// O <video> só entra na página depois de checar isso: display:none não impede o download.
export default function VideoFundo({ src, poster }: { src: string; poster: string }) {
  const [ok, setOk] = useState(false);
  useEffect(() => {
    const c = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    setOk(!matchMedia('(prefers-reduced-motion:reduce)').matches && !c?.saveData);
  }, []);
  return ok ? <video className="cinema-v" autoPlay muted loop playsInline preload="auto" poster={poster} aria-hidden="true"><source src={src} type="video/mp4" /></video> : null;
}
