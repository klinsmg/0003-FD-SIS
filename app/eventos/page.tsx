import Link from 'next/link';
import FormSite from '@/components/FormSite';
import { Topo } from '@/components/Secoes';
import { eventosTipos } from '@/lib/conteudo';
import { json, migalhaLd } from '@/lib/seo';

export const metadata = { title: 'Eventos', description: 'Aniversários, jantares corporativos, encontros e celebrações privadas no OUE Sushi. Solicite uma proposta para o seu evento.' };

export default function Eventos() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json(migalhaLd('Eventos', '/eventos')) }} />
      <Topo eyebrow="eventos e celebrações" titulo={<>Uma noite <em>só sua</em></>} texto="Aniversários, jantares corporativos, encontros e celebrações privadas, com a atmosfera e a condução do Chef Anderson Haruo." />
      <section className="sec wrap" aria-labelledby="tipos-t">
        <h2 id="tipos-t" className="sr-only">Tipos de evento</h2>
        <ul className="mosaico">{eventosTipos.map(([t, x]) => <li key={t} data-reveal><h3>{t}</h3><p>{x}</p></li>)}</ul>
      </section>
      <section className="sec wrap" aria-labelledby="cap-t">
        <header className="sec-cab" data-reveal><p className="script">capacidade e ambientes</p><h2 id="cap-t">Espaço para <em>grupos</em></h2>
          <p>O salão comporta cerca de 200 lugares, com mesas para casais, grupos e celebrações. Os ambientes e formatos são combinados com a nossa equipe conforme a data e o número de convidados.</p></header>
      </section>
      <section className="sec wrap form-evento" id="proposta" aria-labelledby="prop-t">
        <header className="sec-cab"><p className="script">solicitação</p><h2 id="prop-t">Solicitar <em>proposta</em></h2></header>
        <FormSite tipo="evento" id="e" />
      </section>
      <p className="centro sec wrap">Prefere conversar? <Link className="btn btn-o" href="/contato">Ir para o contato</Link></p>
    </main>
  );
}
