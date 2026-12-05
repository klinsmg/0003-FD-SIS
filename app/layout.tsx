import Petalas from '@/components/Petalas';
import Faca from '@/components/Faca';
import type { Metadata, Viewport } from 'next';
import { Cormorant_Garamond, EB_Garamond, Inter } from 'next/font/google';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SemRodape from '@/components/SemRodape';
import Lazy from '@/components/Lazy';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { site } from '@/lib/info';
import { linhasHorario } from '@/lib/horarios';
import { json, restauranteLd } from '@/lib/seo';
import './tema.css';
import './globals.css';
import './oue.css';

const titulo = EB_Garamond({ weight: ['400'], style: ['normal', 'italic'], subsets: ['latin'], variable: '--f-titulo', display: 'swap' });
const script = EB_Garamond({ weight: '400', style: 'italic', subsets: ['latin'], variable: '--f-script', display: 'swap' });
const frase = Cormorant_Garamond({ weight: ['500'], subsets: ['latin'], variable: '--f-frase', display: 'swap' });
const corpo = Inter({ subsets: ['latin'], variable: '--f-corpo', display: 'swap' });

const desc = 'OUE Sushi em Alphaville, Barueri: omakase com o chef Anderson Haruo, nos formatos One, Origin e Special. Reserve sua mesa pelo site.';
const titulo_ = 'OUE Sushi | Omakase em Alphaville';
// Google Search Console: GOOGLE_SITE_VERIFICATION = o código da tag "meta" (só o content)
const verificacao = /^[\w-]{10,100}$/.test(process.env.GOOGLE_SITE_VERIFICATION ?? '') ? process.env.GOOGLE_SITE_VERIFICATION : undefined;
export const metadata: Metadata = {
  metadataBase: new URL(site),
  alternates: { canonical: './' },
  title: { default: titulo_, template: '%s | OUE Sushi' },
  description: desc,
  applicationName: 'OUE Sushi',
  keywords: ['OUE Sushi', 'omakase Alphaville', 'restaurante japonês Barueri', 'sushi Alphaville', 'Anderson Haruo', 'reserva restaurante japonês'],
  openGraph: { title: titulo_, description: desc, locale: 'pt_BR', type: 'website', siteName: 'OUE Sushi', url: './', images: [{ url: '/og.jpg', width: 1200, height: 630, alt: 'Logotipo do OUE Sushi' }] },
  twitter: { card: 'summary_large_image', title: titulo_, description: desc, images: ['/og.jpg'] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } },
  ...(verificacao && { verification: { google: verificacao } }),
};
export const viewport: Viewport = { themeColor: '#120808' };

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const ld = restauranteLd(await linhasHorario());
  return (
    <html lang="pt-BR" className={`${titulo.variable} ${script.variable} ${corpo.variable} ${frase.variable}`}>
      <body>
        <a className="pular" href="#conteudo">Pular para o conteúdo</a>
        <Header />
        <div id="conteudo" tabIndex={-1}>{children}</div>
        <SemRodape><Footer /></SemRodape>
        <Lazy />
        <Petalas />
        <Faca />
        <Analytics />
        <SpeedInsights />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json(ld) }} />
      </body>
    </html>
  );
}
