import type { MetadataRoute } from 'next';

// Manifest do site (ícones 192/512 e cores da marca).
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'OUE Sushi', short_name: 'OUE', description: 'Omakase em Alphaville, Barueri-SP. Reserve sua mesa.',
    start_url: '/', display: 'browser', lang: 'pt-BR', background_color: '#160507', theme_color: '#160507',
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };
}
