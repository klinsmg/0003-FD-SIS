// Textos alternativos (alt) de TODAS as imagens: fonte única. As páginas leem daqui e o /alt.txt é gerado daqui.
// Slots de imagem em public/img/oue/<chave>.webp: trocou uma foto? Substitua o arquivo e atualize o texto aqui.
export const ALT = {
  logo: 'Logotipo do OUE Sushi',
  hero: 'Salão do OUE Sushi com poltronas vermelhas, mesas de madeira escura e estátua de Buda iluminada ao fundo',
  chef: 'Retrato do chef Anderson Haruo Yamaguchi, de dólmã branco e braços cruzados',
  salao: 'Salão do OUE Sushi com mesas redondas, poltronas vermelhas e escultura de Buda ao fundo',
  letreiro: 'Salão do OUE Sushi e letreiro OUE iluminado em vermelho',
  ebi: 'Camarões empanados ao molho sweet chili',
  vieira: 'Niguiri de vieira com broto sobre prato escuro',
  ovas: 'Entrada coberta de ovas, servida em taça sobre gelo',
  torre: 'Torre de dois andares com sushis e gelo seco',
  sashimi: 'Sashimis variados sobre gelo em tigela',
  'prato-tostado': 'Salmão maçaricado com ovas e cebolinha, erguido por hashis',
  'prato-sashimi': 'Seleção de sashimis sobre gelo em tigela de metal martelado',
  'prato-atum': 'Fatia de atum presa em hashis, com uma gota de molho caindo',
  'prato-hot': 'Hot rolls empanados cobertos por molho escuro',
  'prato-lagosta': 'Lagosta dourada servida em prato azul e branco',
  'prato-vieiras': 'Vieiras servidas em conchas sobre gelo, nas mãos do chef',
  'prato-salmao': 'Sushi prensado de salmão com crocante, erguido por hashis',
  'prato-croquetes': 'Croquetes dourados sobre molho verde, com brotos',
  'prato-ikura': 'Sushi envolto em atum, coberto por ovas e ervas',
  'prato-espetinhos': 'Espetinhos grelhados com molho teriyaki',
  'prato-crocante': 'Sashimi selado com crocante e molho dourado',
} as const;

export const foto = (k: keyof typeof ALT) => `/img/oue/${k}.webp`;
export const arquivos = (Object.keys(ALT) as (keyof typeof ALT)[]).map((k): [string, string] => [foto(k), ALT[k]]);
