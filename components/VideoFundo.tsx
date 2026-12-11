'use client';
import { useEffect, useRef, useState } from 'react';

// Vídeo de fundo em qualquer tela, mesmo com "reduzir movimento" (pedido do cliente); só não entra com "economizar dados".
// Leve: só baixa depois que a página carregou; tela estreita recebe a versão 720p (-m); a foto da hero fica por trás
// (sem `poster`, que baixaria a imagem original de novo) e o vídeo aparece quando começa a tocar; fora da tela, pausa.
export default function VideoFundo({ src }: { src: string }) {
  const [url, setUrl] = useState('');
  const [tocando, setTocando] = useState(false);
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if ((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData) return;
    const liga = () => setUrl(matchMedia('(max-width:899px)').matches ? src.replace('-hd.mp4', '-m.mp4') : src);
    if (document.readyState === 'complete') liga();
    else addEventListener('load', liga, { once: true });
    return () => removeEventListener('load', liga);
  }, [src]);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); });
    io.observe(v);
    return () => io.disconnect();
  }, [url]);

  return url ? <video ref={ref} className={`cinema-v${tocando ? ' tocando' : ''}`} src={url} autoPlay muted loop playsInline preload="auto" aria-hidden="true" onPlaying={() => setTocando(true)} /> : null;
}
