import Legal, { type Secao } from '@/components/Legal';
import { info, wa } from '@/lib/info';

export const metadata = {
  title: 'Termos de uso',
  description: 'Termos de uso do site do OUE Sushi: conta, reserva de mesa, confirmação, cancelamento e valores.',
};

const canal = `[WhatsApp ${info.fone}](${wa('Olá! Tenho uma solicitação sobre privacidade e meus dados.')})`;

const secoes: Secao[] = [
  { id: 'aceitacao', titulo: 'Aceitação', blocos: [`Estes termos regem o uso do site do **${info.nome}** (${info.rua}, ${info.bairro}). Ao usar o site, você concorda com eles, com a [Política de privacidade](/politica-de-privacidade) e com a [Política de cookies](/politica-de-cookies).`] },
  { id: 'reserva', titulo: 'Reserva de mesa', blocos: [
    { lista: [
      'Para reservar é preciso entrar com a sua conta Google e informar dados verdadeiros.',
      'A reserva é feita com pelo menos 1 hora e no máximo 60 dias de antecedência, dentro do horário de funcionamento, para até 20 pessoas. Grupos maiores e eventos são tratados pelo WhatsApp.',
      'Toda reserva começa **pendente** e só vale depois de confirmada pela casa. A situação aparece em "Minha conta".',
      'Cada conta pode ter até 3 reservas em aberto.',
      'Se não puder vir, cancele pelo site antes do horário ou avise a casa.',
    ] },
  ] },
  { id: 'valores', titulo: 'Omakases, valores e disponibilidade', blocos: ['Formatos, itens, preços e horários podem mudar. O site não processa pagamentos nem cobra pela reserva; o consumo é pago na casa. Bebidas e serviço são cobrados à parte. Informe alergias e restrições ao reservar e à equipe na mesa. As fotos são ilustrativas.'] },
  { id: 'uso', titulo: 'Uso permitido', blocos: [{ lista: [
    'Não faça reservas falsas, em duplicidade ou para prejudicar a casa ou terceiros.',
    'Não tente acessar áreas ou dados que não são seus, nem testar vulnerabilidades sem autorização (veja o [security.txt](/.well-known/security.txt)).',
    'Não sobrecarregue o site com acessos automatizados abusivos.',
  ] }] },
  { id: 'propriedade', titulo: 'Propriedade intelectual', blocos: [`Marca, logotipo, textos e imagens pertencem ao ${info.nome} ou são usados com autorização.`] },
  { id: 'responsabilidade', titulo: 'Disponibilidade e responsabilidade', blocos: ['Procuramos manter o site correto e disponível, mas não garantimos ausência de falhas. Nada nestes termos limita direitos garantidos ao consumidor.'] },
  { id: 'lei', titulo: 'Alterações, lei e foro', blocos: ['Podemos atualizar estes termos; vale a versão publicada. Aplicam-se as leis do Brasil, em especial o Código de Defesa do Consumidor e o Marco Civil da Internet, no foro do domicílio do consumidor.'] },
  { id: 'contato', titulo: 'Contato', blocos: [`Dúvidas: ${canal}.`] },
];

export default function Termos() {
  return <Legal atual="/termos-de-uso" titulo="Termos de uso" sub="Como funcionam a conta e a reserva de mesa pelo site." secoes={secoes} />;
}
