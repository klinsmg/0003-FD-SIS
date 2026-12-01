import Legal, { type Secao } from '@/components/Legal';
import { info, wa } from '@/lib/info';

export const metadata = {
  title: 'Política de cookies',
  description: 'Cookies do site do OUE Sushi: só os necessários para login, segurança e reserva, sem publicidade.',
};

const canal = `[WhatsApp ${info.fone}](${wa('Olá! Tenho uma solicitação sobre privacidade e meus dados.')})`;

const secoes: Secao[] = [
  { id: 'uso', titulo: 'O que o site guarda', blocos: [
    'Usamos só cookies próprios estritamente necessários e o armazenamento local do navegador.',
    { tabela: { cab: ['Nome', 'Para quê', 'Duração'], linhas: [
      ['sb-…-auth-token', 'Manter você conectado (protegido contra leitura por scripts)', 'Até sair; sem "Manter conectado", até fechar o navegador'],
      ['manter', 'Lembrar a opção "Manter conectado"', 'Até sair'],
      ['voltar', 'Voltar à página certa depois do login', '10 minutos'],
      ['disp', 'Segurança: limitar tentativas repetidas', '1 ano'],
      ['ck', 'Lembrar que você fechou o aviso de cookies (armazenamento local)', 'Até limpar os dados do site'],
      ['oue-pedido', 'Guardar o pedido em montagem, só quando o delivery está ativo (armazenamento local)', 'Até limpar o pedido ou os dados do site'],
    ] } },
    'Por serem estritamente necessários, não dependem de consentimento prévio.',
  ] },
  { id: 'terceiros', titulo: 'Conteúdo de terceiros', blocos: [{ lista: [
    '**Google Maps:** o mapa incorporado carrega quando você rola até ele e pode definir cookies do Google.',
    '**WhatsApp e Instagram:** nada é enviado até você clicar.',
    '**Vercel Web Analytics e Speed Insights:** estatísticas agregadas, sem cookies.',
  ] }] },
  { id: 'gerenciar', titulo: 'Como apagar', blocos: ['Limpe os dados do site nas configurações do navegador. Bloquear cookies de terceiros pode impedir o mapa de carregar.'] },
  { id: 'contato', titulo: 'Contato', blocos: [`Dúvidas: ${canal}.`] },
];

export default function Cookies() {
  return <Legal atual="/politica-de-cookies" titulo="Política de cookies" sub="O que este site guarda no seu navegador, para quê e como apagar." secoes={secoes} />;
}
