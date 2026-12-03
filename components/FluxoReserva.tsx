'use client';
import { useActionState, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { reservar, type EstadoReserva } from '@/app/reserva/actions';
import { horariosDoDia, type Horario } from '@/lib/regras';
import type { Omakase } from '@/lib/conteudo';
import { cancelamento, unidades } from '@/lib/conteudo';

type D = { omakase: number; unidade: string; data: string; hora: string; pessoas: number; nome: string; fone: string; restricoes: string; alergias: string; aniversario: string; ocasiao: string; obs: string };
const CHAVE = 'oue-reserva';
const reais = (n: number) => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });
const agoraSP = () => { const p = Object.fromEntries(new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Sao_Paulo', hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }).formatToParts(new Date()).map(x => [x.type, x.value])); return { dia: `${p.year}-${p.month}-${p.day}`, min: Number(p.hour) * 60 + Number(p.minute) }; };
const dataBR = (d: string) => d.split('-').reverse().join('/');

// Fluxo em etapas (RF-041). Os dados ficam no navegador (sessionStorage) para voltar sem perder nada e para retomar depois do login.
export default function FluxoReserva({ omakases, linhas, inicial, logado, nomeConta, email, max }: { omakases: Omakase[]; linhas: Horario[]; inicial: number; logado: boolean; nomeConta: string; email: string; max: string }) {
  const multi = unidades.length > 1;
  const etapas = useMemo(() => ['Experiência', ...(multi ? ['Unidade'] : []), 'Data e horário', 'Seus dados', 'Preferências', 'Revisão'], [multi]);
  const [d, setD] = useState<D>({ omakase: inicial, unidade: unidades[0].nome, data: '', hora: '', pessoas: 2, nome: nomeConta, fone: '', restricoes: '', alergias: '', aniversario: '', ocasiao: '', obs: '' });
  const [i, setI] = useState(0);
  const [pronto, setPronto] = useState(false);
  const [e, acao, pendente] = useActionState<EstadoReserva, FormData>(reservar, {});
  const set = <K extends keyof D>(k: K, v: D[K]) => setD(x => ({ ...x, [k]: v }));

  // restaura o que foi digitado antes do login (volta direto para a revisão)
  useEffect(() => {
    try { const s = sessionStorage.getItem(CHAVE); if (s) { const o = JSON.parse(s); setD(x => ({ ...x, ...o.d, nome: o.d?.nome || x.nome })); setI(Math.min(o.i ?? 0, etapas.length - 1)); } } catch { /* sem armazenamento: segue em branco */ }
    setPronto(true);
  }, [etapas.length]);
  useEffect(() => { if (pronto) try { sessionStorage.setItem(CHAVE, JSON.stringify({ d, i })); } catch { /* ignora */ } }, [d, i, pronto]);
  useEffect(() => { if (e.erro) document.getElementById('reserva-erro')?.focus(); }, [e]);

  const om = omakases.find(o => o.id === d.omakase);
  const hoje = agoraSP();
  const slots = useMemo(() => horariosDoDia(linhas, d.data).filter(h => d.data !== hoje.dia || Number(h.slice(0, 2)) * 60 + Number(h.slice(3)) >= hoje.min + 60), [linhas, d.data, hoje.dia, hoje.min]);
  const fone = d.fone.replace(/\D/g, '');
  const etapa = etapas[i];
  const ok = { Experiência: !!om, Unidade: !!d.unidade, 'Data e horário': !!d.data && slots.includes(d.hora) && d.pessoas >= 1 && d.pessoas <= 20, 'Seus dados': d.nome.trim().length > 1 && /^\d{10,13}$/.test(fone), Preferências: true, Revisão: !!om }[etapa];
  const total = om ? om.preco * d.pessoas : 0;

  return (
    <form className="fluxo" action={acao} aria-busy={pendente}>
      <ol className="progresso" aria-label="Etapas da reserva">
        {etapas.map((t, n) => <li key={t} aria-current={n === i ? 'step' : undefined} className={n < i ? 'feito' : ''}><span>{n + 1}</span><b>{t}</b></li>)}
      </ol>
      <p className="nota" aria-live="polite">Etapa {i + 1} de {etapas.length}</p>
      {e.erro && <p id="reserva-erro" className="nota erro" role="alert" tabIndex={-1}>{e.erro}</p>}

      {/* campos reais enviados ao servidor (todos juntos, independentemente da etapa visível) */}
      {(['omakase', 'unidade', 'data', 'hora', 'pessoas', 'nome', 'fone', 'restricoes', 'alergias', 'aniversario', 'ocasiao', 'obs'] as const).map(k => <input key={k} type="hidden" name={k} value={String(d[k])} />)}

      {etapa === 'Experiência' && <fieldset className="etapa"><legend>Escolha a experiência</legend>
        <div className="opcoes">
          {omakases.map(o => (
            <label key={o.id} className={`opcao${o.destaque ? ' premium' : ''}${d.omakase === o.id ? ' sel' : ''}`}>
              <input type="radio" name="_omk" checked={d.omakase === o.id} onChange={() => set('omakase', o.id)} />
              <span className="op-nome">{o.nome}{o.destaque && <em> · Exclusivo</em>}</span>
              <span className="op-preco">{reais(o.preco)} <small>por pessoa</small></span>
              <span className="op-desc">{o.curta}</span>
              <ul>{o.diferenciais.map(x => <li key={x}>{x}</li>)}</ul>
            </label>
          ))}
        </div></fieldset>}

      {etapa === 'Unidade' && <fieldset className="etapa"><legend>Escolha a unidade</legend>
        <div className="opcoes">{unidades.map(u => (
          <label key={u.slug} className={`opcao${d.unidade === u.nome ? ' sel' : ''}`}><input type="radio" name="_un" checked={d.unidade === u.nome} onChange={() => set('unidade', u.nome)} /><span className="op-nome">{u.nome}</span><span className="op-desc">{u.endereco}</span></label>
        ))}</div></fieldset>}

      {etapa === 'Data e horário' && <fieldset className="etapa"><legend>Data, horário e pessoas</legend>
        <label htmlFor="f-data">Data</label>
        <input id="f-data" type="date" value={d.data} min={hoje.dia} max={max} onChange={ev => setD(x => ({ ...x, data: ev.target.value, hora: '' }))} />
        <p id="f-hora-l" className="rotulo">Horário</p>
        {!d.data ? <p className="nota">Escolha uma data para ver os horários.</p>
          : slots.length === 0 ? <p className="nota" role="status">Sem horários disponíveis nesse dia. Escolha outra data.</p>
          : <div className="slots" role="radiogroup" aria-labelledby="f-hora-l">{slots.map(h => <button key={h} type="button" role="radio" aria-checked={d.hora === h} className={d.hora === h ? 'sel' : ''} onClick={() => set('hora', h)}>{h}</button>)}</div>}
        <label htmlFor="f-pes">Número de pessoas</label>
        <div className="stepper">
          <button type="button" aria-label="Menos uma pessoa" disabled={d.pessoas <= 1} onClick={() => set('pessoas', d.pessoas - 1)}>−</button>
          <input id="f-pes" type="number" min={1} max={20} value={d.pessoas} onChange={ev => set('pessoas', Math.max(1, Math.min(20, Number(ev.target.value) || 1)))} />
          <button type="button" aria-label="Mais uma pessoa" disabled={d.pessoas >= 20} onClick={() => set('pessoas', d.pessoas + 1)}>+</button>
        </div>
        {d.pessoas >= 10 && <p className="nota">Grupos grandes: se preferir, <Link href="/eventos">solicite uma proposta de evento</Link>.</p>}
      </fieldset>}

      {etapa === 'Seus dados' && <fieldset className="etapa"><legend>Dados do hóspede</legend>
        <label htmlFor="f-nome">Nome completo</label>
        <input id="f-nome" autoComplete="name" maxLength={60} required value={d.nome} onChange={ev => set('nome', ev.target.value)} />
        <label htmlFor="f-fone">Telefone ou WhatsApp</label>
        <input id="f-fone" type="tel" autoComplete="tel" maxLength={20} required placeholder="(11) 90000-0000" value={d.fone} onChange={ev => set('fone', ev.target.value)} aria-invalid={!!d.fone && !/^\d{10,13}$/.test(fone)} aria-describedby="f-fone-e" />
        <p id="f-fone-e" className="nota">{d.fone && !/^\d{10,13}$/.test(fone) ? 'Informe o telefone com DDD.' : email ? `E-mail da reserva: ${email}` : 'Use o telefone com DDD.'}</p>
      </fieldset>}

      {etapa === 'Preferências' && <fieldset className="etapa"><legend>Preferências e restrições <small>(opcional)</small></legend>
        <label htmlFor="f-res">Restrições alimentares</label><input id="f-res" maxLength={50} value={d.restricoes} onChange={ev => set('restricoes', ev.target.value)} />
        <label htmlFor="f-ale">Alergias</label><input id="f-ale" maxLength={50} value={d.alergias} onChange={ev => set('alergias', ev.target.value)} />
        <label htmlFor="f-ani">Aniversário (data)</label><input id="f-ani" type="date" value={d.aniversario} onChange={ev => set('aniversario', ev.target.value)} />
        <label htmlFor="f-oca">Ocasião especial</label><input id="f-oca" maxLength={30} placeholder="Ex.: pedido de casamento" value={d.ocasiao} onChange={ev => set('ocasiao', ev.target.value)} />
        <label htmlFor="f-obs">Observações</label><textarea id="f-obs" maxLength={100} value={d.obs} onChange={ev => set('obs', ev.target.value)} />
      </fieldset>}

      {etapa === 'Revisão' && om && <section className="etapa" aria-labelledby="rev-t"><h2 id="rev-t">Revise a sua reserva</h2>
        <dl className="resumo">
          <div><dt>Experiência</dt><dd>{om.nome}</dd></div>
          <div><dt>Unidade</dt><dd>{d.unidade}</dd></div>
          <div><dt>Data e horário</dt><dd>{dataBR(d.data)} às {d.hora}</dd></div>
          <div><dt>Pessoas</dt><dd>{d.pessoas}</dd></div>
          <div><dt>Preço por pessoa</dt><dd>{reais(om.preco)}</dd></div>
          <div><dt>Total estimado</dt><dd><b>{reais(total)}</b></dd></div>
          <div><dt>Hóspede</dt><dd>{d.nome} · {d.fone}</dd></div>
          {(d.restricoes || d.alergias || d.ocasiao || d.obs || d.aniversario) && <div><dt>Preferências</dt><dd>{[d.restricoes, d.alergias && `Alergias: ${d.alergias}`, d.aniversario && `Aniversário: ${dataBR(d.aniversario).slice(0, 5)}`, d.ocasiao, d.obs].filter(Boolean).join(' · ')}</dd></div>}
        </dl>
        <p className="nota">Total estimado: bebidas e serviço são cobrados à parte.</p>
        <p className="cancel"><b>Política de cancelamento.</b> {cancelamento}</p>
        {!logado && <p className="nota" role="status">Para confirmar é preciso entrar na sua conta. Seus dados ficam salvos e você volta para esta etapa.</p>}
      </section>}

      <div className="acoes">
        {i > 0 && <button type="button" className="btn btn-o" onClick={() => setI(i - 1)} disabled={pendente}>Voltar</button>}
        {i < etapas.length - 1
          ? <button type="button" className="btn btn-p" disabled={!ok} onClick={() => setI(i + 1)}>Continuar</button>
          : <button type="submit" className="btn btn-p" disabled={pendente || !ok} onClick={() => { try { sessionStorage.setItem(CHAVE, JSON.stringify({ d, i })); } catch { /* ignora */ } }}>{pendente ? 'Confirmando…' : logado ? 'Confirmar reserva' : 'Entrar e confirmar reserva'}</button>}
      </div>
    </form>
  );
}
