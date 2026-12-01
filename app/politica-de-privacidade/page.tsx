import Legal, { type Secao } from '@/components/Legal';
import { info, wa } from '@/lib/info';

export const metadata = {
  title: 'Política de privacidade',
  description: 'Como o OUE Sushi trata os dados da sua conta e das suas reservas de mesa (LGPD).',
};

const canal = `[WhatsApp ${info.fone}](${wa('Olá! Tenho uma solicitação sobre privacidade e meus dados.')})`;

const secoes: Secao[] = [
  { id: 'introducao', titulo: 'Introdução', blocos: [
    `Esta política explica como o **${info.nome}**, em ${info.rua}, ${info.bairro}, trata dados pessoais de quem visita este site e reserva mesas, conforme a Lei Geral de Proteção de Dados (LGPD, Lei nº 13.709/2018).`,
    'O site não processa pagamentos e não vende dados pessoais.',
  ] },
  { id: 'coletamos', titulo: 'Informações que coletamos', blocos: [
    { lista: [
      '**Conta:** ao entrar com o Google, recebemos nome, e-mail e um identificador da conta. Você pode informar telefone e corrigir o nome em "Minha conta".',
      '**Reserva:** nome, telefone, data, horário, número de pessoas, formato de omakase escolhido, observações (por exemplo, alergias) e a situação da reserva. Informe nas observações só o necessário para atender você.',
      '**Contato:** nome e mensagem do formulário de contato, que abrem uma conversa no WhatsApp.',
      '**Técnicos:** o provedor de hospedagem pode registrar IP, navegador, data, hora e página acessada. Usamos Vercel Web Analytics e Speed Insights, que geram estatísticas agregadas sem cookies.',
      '**Segurança:** em tentativas de acesso às áreas restritas guardamos IP, um código aleatório do cookie de segurança, a conta e a hora, para bloquear abusos.',
    ] },
  ] },
  { id: 'uso', titulo: 'Para que usamos e base legal', blocos: [
    { tabela: { cab: ['Finalidade', 'Base legal (LGPD, art. 7º)'], linhas: [
      ['Criar e manter a conta; registrar, confirmar e atender a reserva', 'Execução de contrato ou de procedimentos preliminares a pedido do titular (V)'],
      ['Observações sobre alergias ou restrições informadas por você', 'Consentimento (art. 11, I): informar é opcional'],
      ['Responder dúvidas e pedidos de evento', 'Procedimentos preliminares (V) e legítimo interesse (IX)'],
      ['Segurança, funcionamento e estatísticas agregadas do site', 'Legítimo interesse (IX)'],
      ['Cumprir obrigações legais', 'Cumprimento de obrigação legal (II)'],
    ] } },
  ] },
  { id: 'terceiros', titulo: 'Serviços de terceiros', blocos: [
    { tabela: { cab: ['Serviço', 'Para quê'], linhas: [
      ['Google (login e mapa)', 'Entrar na conta e mostrar como chegar'],
      ['Supabase', 'Banco de dados e autenticação'],
      ['WhatsApp e Instagram (Meta)', 'Contato e redes sociais, quando você clica'],
      ['Vercel', 'Hospedagem, proteção e estatísticas agregadas'],
    ] } },
    'Esses serviços podem tratar dados fora do Brasil, com as garantias previstas na LGPD (art. 33). Também podemos compartilhar dados por exigência legal.',
  ] },
  { id: 'retencao', titulo: 'Retenção e segurança', blocos: [
    'Conta e reservas ficam guardadas enquanto a conta existir ou pelo prazo exigido por lei; você pode pedir a exclusão. Registros de segurança são apagados após o prazo de proteção. O site usa HTTPS, cabeçalhos de segurança e acesso restrito: cada cliente vê só os próprios dados.',
  ] },
  { id: 'equipe', titulo: 'Equipe da casa', blocos: ['De quem trabalha na casa e usa as áreas restritas guardamos e-mail, papel de acesso e registros de acesso, para segurança do sistema.'] },
  { id: 'criancas', titulo: 'Crianças e adolescentes', blocos: ['Reservas pelo site devem ser feitas por maiores de 18 anos.'] },
  { id: 'direitos', titulo: 'Seus direitos', blocos: [
    'Pela LGPD (art. 18), você pode pedir confirmação do tratamento, acesso, correção, anonimização, bloqueio ou eliminação, portabilidade, informação sobre compartilhamento e revogação do consentimento.',
    `Para exercer seus direitos, fale conosco pelo ${canal}. Você também pode reclamar à Autoridade Nacional de Proteção de Dados (ANPD).`,
  ] },
  { id: 'cookies', titulo: 'Cookies', blocos: ['Veja a [Política de cookies](/politica-de-cookies).'] },
  { id: 'controlador', titulo: 'Controlador e contato', blocos: [`**Controlador:** ${info.nome} (razão social e CNPJ a informar), ${info.rua}, ${info.bairro}.`, `**Contato:** ${canal}.`] },
];

export default function Privacidade() {
  return <Legal atual="/politica-de-privacidade" titulo="Política de privacidade" sub="Quais dados tratamos quando você cria a conta, reserva uma mesa ou fala com a gente, para quê, e quais são os seus direitos." secoes={secoes} />;
}
