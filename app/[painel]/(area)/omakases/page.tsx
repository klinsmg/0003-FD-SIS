import { exigirLoja } from '@/lib/admin';
import { doisDec } from '@/lib/regras';
import BotaoEnviar from '@/components/BotaoEnviar';
import { salvarOmakase } from '../actions';

export const metadata = { title: 'Omakases' };

// Os 3 formatos da casa: não se cria nem se apaga, só se edita (Loja e Dev).
export default async function OmakasesAdmin({ params, searchParams }: { params: Promise<{ painel: string }>; searchParams: Promise<{ ok?: string; erro?: string }> }) {
  const { ok, erro } = await searchParams;
  const { supabase } = await exigirLoja((await params).painel);
  const { data: lista } = await supabase.from('omakases').select('id, name, description, items, price_cents, featured, active').order('id');
  return (
    <main>
      <header className="pg-cab wrap"><p className="script">painel</p><h1><em>Omakases</em></h1></header>
      <div className="wrap conta-caixa">
        {ok && <p className="nota" role="status">Omakase salvo. O site já mostra a mudança.</p>}
        {erro && <p className="nota" role="alert">Não foi possível salvar. Confira o nome e o preço (ex.: 219,00).</p>}
        {lista?.map(o => (
          <section key={o.id} aria-labelledby={`omk-${o.id}`}>
            <h2 className="conta-tit" id={`omk-${o.id}`}>{o.name}</h2>
            <form className="form" action={salvarOmakase}>
              <input type="hidden" name="id" value={o.id} />
              <label htmlFor={`n-${o.id}`}>Nome</label>
              <input id={`n-${o.id}`} name="name" maxLength={60} required defaultValue={o.name} />
              <label htmlFor={`p-${o.id}`}>Preço por pessoa (vazio = sob consulta)</label>
              <input id={`p-${o.id}`} name="preco" inputMode="decimal" maxLength={12} defaultValue={doisDec(o.price_cents)} />
              <label htmlFor={`d-${o.id}`}>Descrição</label>
              <textarea id={`d-${o.id}`} name="description" maxLength={300} defaultValue={o.description} />
              <label htmlFor={`i-${o.id}`}>Destaques (um por linha)</label>
              <textarea id={`i-${o.id}`} name="items" maxLength={600} defaultValue={o.items} />
              <label className="conta-check"><input type="checkbox" name="featured" defaultChecked={o.featured} /> Marcar como &quot;Mais pedido&quot;</label>
              <label className="conta-check"><input type="checkbox" name="active" defaultChecked={o.active} /> Disponível (aparece no site e na reserva)</label>
              <BotaoEnviar pendente="Salvando…">Salvar</BotaoEnviar>
            </form>
          </section>
        ))}
        {!lista?.length && <p className="nota">Nenhum omakase no banco: aplique a migração 027.</p>}
      </div>
    </main>
  );
}
