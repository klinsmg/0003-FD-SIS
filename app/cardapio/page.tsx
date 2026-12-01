import FormPedido from '@/components/FormPedido';
import { createClient } from '@supabase/supabase-js';
import type { Database } from '@/lib/database.types';
import { exigirEntregas } from '@/lib/entregas';
import { reais } from '@/lib/conta';
import { A } from '@/lib/alp';

// Delivery: só existe com a chave "Entregas" ligada pelo Dev. Os itens vêm do banco (cadastrados pela Loja em Produtos
// e Categorias); o carrinho é o de lib/carrinho.ts e o pedido é gravado por createOrder, com os preços do banco.
export const dynamic = 'force-dynamic';
export const metadata = { title: 'Delivery', description: 'Delivery do OUE Sushi.', robots: { index: false, follow: false } };

const q = (v: unknown) => JSON.stringify(v);
async function produtos() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL, chave = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !chave) return [];
  const sb = createClient<Database>(url, chave, { auth: { persistSession: false, autoRefreshToken: false } });
  const { data } = await sb.from('categories').select('slug, name, products(id, name, description, price_cents, is_informational, product_variants(label, price_cents))').eq('active', true).order('name');
  return (data ?? []).filter(c => c.products.some(p => !p.is_informational));
}
// linha do pedido (renderizada pelo Alpine, uma por item do carrinho)
const LINHA = `<li x-data="{det:false}">
  <div class="linha-topo">
    <span class="linha-nome"><b x-text="i.n"></b> <small x-show="i.v" x-text="i.v"></small></span>
    <span class="linha-preco" x-text="linha(i)"></span>
  </div>
  <small class="linha-opc" x-show="resumo(i)" x-text="resumo(i)"></small>
  <div class="linha-acoes">
    <span class="stepper">
      <button type="button" aria-label="Remover uma unidade" x-on:click="dec(i.k)">−</button>
      <output x-text="i.q"></output>
      <button type="button" aria-label="Adicionar uma unidade" x-on:click="add(i.k,i.n,i.v,i.p)">+</button>
    </span>
    <button type="button" class="det" x-show="!det && !i.obs" x-on:click="det=true; $nextTick(()=>$el.closest('li').querySelector('input').focus())">+ detalhe</button>
    <button type="button" class="remover" aria-label="Remover item do pedido" x-on:click="del(i.k)">×</button>
  </div>
  <label class="linha-obs" x-show="det || i.obs">
    <span class="sr-only">Detalhes do item</span>
    <input type="text" placeholder="Detalhes (ex.: sem cebola)" maxlength="240" x-model="i.obs">
  </label>
</li>`;



/* campos de endereço (usados no pop-up e no pedido); CEP preenche rua/bairro/cidade/UF */
const OPCAO_SALVA = `<option x-bind:value="s.id" x-text="s.label + ' – ' + s.street + ', ' + s.number"></option>`;
const campoEnd = (foco?: string) => (
  <>
    <label x-show="salvos.length>0" x-cloak="">Endereço salvo
      <select {...A({ 'x-model': 'salvoId', 'x-on:change': 'usarSalvo()' })}>
        <option value="">Digitar outro endereço</option>
        <template x-for="s in salvos" {...A({ 'x-bind:key': 's.id' })} dangerouslySetInnerHTML={{ __html: OPCAO_SALVA }} />
      </select>
    </label>
    <label>CEP<input type="text" inputMode="numeric" autoComplete="postal-code" maxLength={9} placeholder="00000-000" data-foco={foco} {...A({ 'x-model': 'a.cep', 'x-on:input': 'mascCep()' })} /></label>
    <p className="cep-msg" aria-live="polite" x-show="cepMsg" x-text="cepMsg" x-cloak="" />
    <label>Rua<input type="text" autoComplete="address-line1" maxLength={100} {...A({ 'x-model': 'a.rua' })} /></label>
    <div className="duas">
      <label>Número<input type="text" autoComplete="off" maxLength={10} data-num="" {...A({ 'x-model': 'a.num' })} /></label>
      <label>Complemento<input type="text" autoComplete="address-line2" maxLength={60} {...A({ 'x-model': 'a.comp' })} /></label>
    </div>
    <label>Bairro<input type="text" autoComplete="address-level3" maxLength={100} {...A({ 'x-model': 'a.bairro' })} /></label>
    <div className="duas uf">
      <label>Cidade<input type="text" autoComplete="address-level2" maxLength={100} {...A({ 'x-model': 'a.cidade' })} /></label>
      <label>UF<input type="text" autoComplete="address-level1" maxLength={2} {...A({ 'x-model': 'a.uf' })} /></label>
    </div>
  </>
);

export default async function Cardapio() {
  await exigirEntregas();
  const cats = await produtos();
  return (
    <>
    <main
      x-data={`carrinho(${q({ ids: cats.map(c => c.slug), paiDaSub: {}, molhos: [] })})`}
      {...A({ 'x-on:keydown.escape.window': "open=false; passo=''" })}
    >
      <header className="pg-cab wrap">
        <p className="script">delivery</p>
        <h1>Peça o seu <em>OUE</em></h1>
      </header>

      <div className="wrap">
        {!cats.length && <p className="nota">Nenhum item disponível no momento.</p>}
        {cats.map(c => (
          <section key={c.slug} className="sec" id={c.slug}>
            <h2><span className="tt">{c.name}</span></h2>
            <div className="grade">
              {c.products.filter(p => !p.is_informational).map(p => (
                <div key={p.id} className="item">
                  <div className="item-info">
                    <p className="nome">{p.name}</p>
                    {p.description && <p>{p.description}</p>}
                    <div className="vars">
                      {(p.product_variants.length ? p.product_variants : [{ label: '', price_cents: p.price_cents }]).map(v => {
                        const k = q(`${c.slug}|${p.name}|${v.label}`), preco = v.price_cents == null ? null : v.price_cents / 100;
                        const adiciona = `add(${k},${q(p.name)},${q(v.label)},${preco ?? 'null'})`;
                        return (
                          <div key={v.label} className="var">
                            <span className="var-txt">{v.label && <small>{v.label}</small>}<span className="preco">{v.price_cents == null ? 'Valor a confirmar' : reais(v.price_cents)}</span></span>
                            <button type="button" className="add" aria-label={`Adicionar ${p.name} ao pedido`} {...A({ 'x-show': `qtd(${k})===0`, 'x-on:click': adiciona })}>Adicionar +</button>
                            <span className="stepper" {...A({ 'x-show': `qtd(${k})>0` })} style={{ display: 'none' }}>
                              <button type="button" aria-label={`Remover uma unidade de ${p.name}`} {...A({ 'x-on:click': `dec(${k})` })}>−</button>
                              <output aria-live="polite" x-text={`qtd(${k})`}>0</output>
                              <button type="button" aria-label={`Adicionar mais uma unidade de ${p.name}`} {...A({ 'x-on:click': adiciona })}>+</button>
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
      <p className="aviso-menu wrap">A casa confirma o pedido, a taxa de entrega e a forma de pagamento.</p>

      {/* barra do pedido (aparece com itens no carrinho) */}
      <button type="button" className="barra-pedido" x-show="qtdTotal>0 && !open" x-cloak="" {...A({ 'x-on:click': 'abrir($el)' })}>
        <span><b x-text="qtdTotal" /> <span x-text="qtdTotal===1?'item':'itens'" /> no pedido</span>
        <span className="barra-total" x-text="totalTxt" />
        <span className="barra-cta">Ver pedido →</span>
      </button>

      {/* sequência de pop-ups: nome > retirar ou entregar > endereço (só entrega) */}
      <div className="gaveta-fundo nome-fundo" x-show="passo!==''" x-cloak="" {...A({ 'x-on:click': 'fecharPasso()' })} />
      <div className="nome-modal" role="dialog" aria-modal="true" aria-label="Dados do pedido" x-show="passo!==''" x-cloak="" {...A({ 'x-on:keydown.tab': 'trap($event)' })}>
        <div className="passo" x-show="passo==='nome'" x-cloak="">
          <h2>Qual é o seu nome?</h2>
          <p>Ele identifica o seu pedido para a loja.</p>
          <label>Seu nome
            <input type="text" autoComplete="name" maxLength={60} data-foco="nome" {...A({ 'x-model': 'nomeTmp', 'x-on:keydown.enter.prevent': 'confirmarNome()' })} />
          </label>
          <p className="erro" role="alert" x-show="nomeErro" x-text="nomeErro" x-cloak="" />
          <button type="button" className="btn btn-p" {...A({ 'x-on:click': 'confirmarNome()' })}>Continuar</button>
        </div>

        <div className="passo" x-show="passo==='tipo'" x-cloak="">
          <h2>Como prefere receber?</h2>
          <p>Escolha retirar na loja ou receber em casa.</p>
          <div className="opcoes">
            <button type="button" className="opcao" data-foco="tipo" {...A({ 'x-on:click': "escolher('retirada')" })}><b>Retirar na loja</b><span>Você busca o pedido</span></button>
            <button type="button" className="opcao" {...A({ 'x-on:click': "escolher('entrega')" })}><b>Entrega</b><span>Levamos até você</span></button>
          </div>
        </div>

        <div className="passo" x-show="passo==='end'" x-cloak="">
          <h2>Endereço de entrega</h2>
          <p>Digite o CEP e preenchemos o resto para você.</p>
          {campoEnd('end')}
          <p className="erro" role="alert" x-show="endErro" x-text="endErro" x-cloak="" />
          <button type="button" className="btn btn-p" {...A({ 'x-on:click': 'confirmarEnd()' })}>Continuar</button>
          <button type="button" className="limpar" {...A({ 'x-on:click': 'voltarTipo()' })}>Voltar</button>
        </div>
      </div>

      {/* gaveta do pedido */}
      <div className="gaveta-fundo" x-show="open" x-cloak="" {...A({ 'x-on:click': 'open=false' })} />
      {/* confirmação do "Limpar" (mesmo visual do components/Confirmar.tsx); fora da gaveta para o trap de Tab não interferir */}
      <dialog className="confirmar" x-ref="dlgLimpar" aria-labelledby="dlg-limpar-t" aria-describedby="dlg-limpar-d" {...A({ 'x-on:keydown.escape.stop': '$el.close()' })}>
        <p className="confirmar-tit" id="dlg-limpar-t">Limpar o pedido?</p>
        <p className="confirmar-det" id="dlg-limpar-d">Todos os itens e observações saem do seu pedido.</p>
        <div className="confirmar-acoes">
          <button type="button" className="btn btn-o" autoFocus {...A({ 'x-on:click': '$refs.dlgLimpar.close()' })}>Cancelar</button>
          <button type="button" className="btn btn-perigo" {...A({ 'x-on:click': 'limpar(); $refs.dlgLimpar.close()' })}>Limpar pedido</button>
        </div>
      </dialog>
      <aside className="gaveta" role="dialog" aria-modal="true" aria-labelledby="gaveta-tit" x-show="open" x-cloak="" {...A({ 'x-on:keydown.tab': 'trap($event)' })}>
        <header>
          <h2 id="gaveta-tit">Seu pedido</h2>
          <button type="button" className="limpar limpar-top" x-show="itens.length>0" x-cloak="" {...A({ 'x-on:click': '$refs.dlgLimpar.showModal()' })}>Limpar</button>
          <button type="button" className="fechar" aria-label="Fechar pedido" x-ref="fechar" {...A({ 'x-on:click': 'open=false' })}>×</button>
        </header>

        <div className="gaveta-corpo">
          <p className="vazio-pedido" x-show="itens.length===0">Seu pedido está vazio. Toque em &quot;Adicionar +&quot; nos itens do cardápio.</p>

          {/* resumo dos dados (abre para editar nome, retirada/entrega, endereço e observações) */}
          <details className="dados-res" x-show="itens.length>0">
            <summary>
              <span className="res-txt" x-text="(nome.trim()||'Seu nome') + ' · ' + (tipo==='entrega' ? 'Entrega' + (a.rua ? ' · ' + a.rua + (a.num ? ', ' + a.num : '') : '') : 'Retirar na loja')" />
              <span className="res-alt">Alterar</span>
            </summary>
            <div className="dados">
              <label>Seu nome<input type="text" autoComplete="name" maxLength={60} {...A({ 'x-model': 'nome' })} /></label>
              <fieldset>
                <legend>Como prefere receber?</legend>
                <label className="radio"><input type="radio" value="retirada" {...A({ 'x-model': 'tipo', 'x-on:change': 'tipoOk=true' })} /> Retirar na loja</label>
                <label className="radio"><input type="radio" value="entrega" {...A({ 'x-model': 'tipo', 'x-on:change': 'tipoOk=true' })} /> Entrega</label>
              </fieldset>
              <div className="end-campos" x-show="tipo==='entrega'" x-cloak="">{campoEnd()}
              </div>
              <label>Observações do pedido (opcional)<textarea rows={2} maxLength={300} {...A({ 'x-model': 'obs' })} /></label>
            </div>
          </details>

          <ul className="linhas">
            {/* conteúdo do template em HTML bruto: JSX dentro de <template> quebra a hidratação do React */}
            <template x-for="i in itens" {...A({ 'x-bind:key': 'i.k' })} dangerouslySetInnerHTML={{ __html: LINHA }} />
          </ul>

        </div>

        <footer x-show="itens.length>0">
          <p className="total"><span>Total estimado</span><b x-text="totalTxt" /></p>
          <p className="nota">Valores de referência. Para finalizar, entre com a sua conta; a loja confirma a taxa de entrega e a forma de pagamento.</p>
          <p className="erro" role="alert" x-show="erro" x-text="erro" x-cloak="" />
          <FormPedido />
          <button type="button" className="btn btn-p enviar" {...A({ 'x-on:click': 'finalizar()' })}>Finalizar pedido</button>
        </footer>
      </aside>
    </main>
    </>
  );
}
