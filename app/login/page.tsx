import { redirect } from 'next/navigation';
import SocialLoginButtons from '@/components/SocialLoginButtons';
import { usuarioAtual } from '@/lib/supabase/server';

export const metadata = { title: 'Entrar', description: 'Entre na sua conta OUE Sushi com o Google para reservar sua mesa.', robots: { index: false, follow: false } };

export default async function Login({ searchParams }: { searchParams: Promise<{ erro?: string }> }) {
  const { erro } = await searchParams;
  const { user } = await usuarioAtual();
  if (user) redirect('/conta');

  return (
    <main>
      <header className="pg-cab wrap">
        <p className="script">sua conta</p>
        <h1>Entrar no <em>OUE Sushi</em></h1>
        <p>Entre com o Google para reservar e acompanhar suas mesas.</p>
      </header>
      <div className="wrap conta-caixa">
        <SocialLoginButtons falhou={erro === '1'} />
        <p className="nota">Usamos só seu nome e e-mail do Google para criar a conta. Veja a <a href="/politica-de-privacidade">Política de Privacidade</a>.</p>
      </div>
    </main>
  );
}
