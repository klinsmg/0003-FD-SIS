'use client';
import { useActionState, useState } from 'react';
import type { Estado } from '@/app/contato/actions';
import { enviarContato, enviarEvento } from '@/app/contato/actions';
import { TIPOS_EVENTO, unidades } from '@/lib/conteudo';

// Formulário de contato (tipo="contato") e de eventos (tipo="evento"): loading, erro, sucesso e antispam (campo-isca + tempo).
export default function FormSite({ tipo, id }: { tipo: 'contato' | 'evento'; id: string }) {
  const [e, acao, pendente] = useActionState<Estado, FormData>(tipo === 'evento' ? enviarEvento : enviarContato, {});
  const [aberto] = useState(() => String(Date.now()));
  const v = (k: string) => e.campos?.[k] ?? '';
  const multi = unidades.length > 1;
  if (e.ok) return <p className="nota ok" role="status">Recebemos {tipo === 'evento' ? 'o seu pedido de proposta' : 'a sua mensagem'}. A nossa equipe retorna em breve pelo e-mail ou WhatsApp informado.</p>;
  return (
    <form className="form" action={acao} key={e.erro ?? 'novo'} aria-busy={pendente}>
      <input type="hidden" name="t" value={aberto} />
      <div className="isca" aria-hidden="true"><label htmlFor={`${id}-site`}>Não preencha</label><input id={`${id}-site`} name="site" tabIndex={-1} autoComplete="off" /></div>
      {e.erro && <p className="nota erro" role="alert">{e.erro}</p>}
      <label htmlFor={`${id}-nome`}>Nome completo</label>
      <input id={`${id}-nome`} name="nome" autoComplete="name" maxLength={80} required defaultValue={v('nome')} />
      <label htmlFor={`${id}-fone`}>Telefone ou WhatsApp</label>
      <input id={`${id}-fone`} name="fone" type="tel" autoComplete="tel" maxLength={20} required placeholder="(11) 90000-0000" defaultValue={v('fone')} />
      <label htmlFor={`${id}-email`}>E-mail</label>
      <input id={`${id}-email`} name="email" type="email" autoComplete="email" maxLength={120} required defaultValue={v('email')} />
      {tipo === 'contato' && <>
        <label htmlFor={`${id}-assunto`}>Assunto</label>
        <input id={`${id}-assunto`} name="assunto" maxLength={80} defaultValue={v('assunto')} />
      </>}
      {tipo === 'evento' && <>
        <label htmlFor={`${id}-tipo`}>Tipo de evento</label>
        <select id={`${id}-tipo`} name="tipoEvento" required defaultValue={v('tipoEvento')}>
          <option value="" disabled>Selecione</option>
          {TIPOS_EVENTO.map(t => <option key={t}>{t}</option>)}
        </select>
        <label htmlFor={`${id}-data`}>Data pretendida</label>
        <input id={`${id}-data`} name="data" type="date" required min={new Date().toISOString().slice(0, 10)} defaultValue={v('data')} />
        <label htmlFor={`${id}-conv`}>Número de convidados</label>
        <input id={`${id}-conv`} name="convidados" type="number" min={1} max={1000} required defaultValue={v('convidados')} />
      </>}
      {multi && <>
        <label htmlFor={`${id}-un`}>Unidade de interesse</label>
        <select id={`${id}-un`} name="unidade" defaultValue={v('unidade')}>
          <option value="">Sem preferência</option>
          {unidades.map(u => <option key={u.slug}>{u.nome}</option>)}
        </select>
      </>}
      <label htmlFor={`${id}-msg`}>{tipo === 'evento' ? 'Observações (opcional)' : 'Mensagem'}</label>
      <textarea id={`${id}-msg`} name={tipo === 'evento' ? 'obs' : 'mensagem'} maxLength={1000} required={tipo === 'contato'} defaultValue={v(tipo === 'evento' ? 'obs' : 'mensagem')} />
      <button className="btn btn-p" type="submit" disabled={pendente}>{pendente ? 'Enviando…' : tipo === 'evento' ? 'Solicitar proposta para eventos' : 'Enviar mensagem'}</button>
    </form>
  );
}
