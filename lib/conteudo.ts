// CONTEÚDO do site (PRD/PRF do OUE Sushi). Textos, preços, unidades e imagens ficam aqui, separados das páginas (RT-004).
// Itens com `exemplo: true` ou `pendente: true` são provisórios: troque pelo dado real e remova a marca.
import type { Horario } from '@/lib/regras';

// ===== vídeos: slots reservados. Para ligar, ponha o arquivo em public/video/ e informe o caminho (ex.: '/video/hero.mp4').
// Enquanto for null, a página mostra só a imagem de fallback. Em celular o vídeo nunca carrega (só a imagem).
export const videos = { hero: "/video/hero-hd.mp4" as string | null, experiencia: null as string | null };

export type Omakase = { id: number; slug: 'one' | 'origin' | 'special'; nome: string; img: 'vieira' | 'sashimi' | 'torre'; curta: string; descricao: string; diferenciais: string[]; preco: number; destaque?: boolean };
// id 1, 2 e 3 = linhas da tabela omakases no banco (a reserva grava esse id). Nome, descrição e itens vêm daqui; o preço
// vem do painel quando estiver preenchido (lib/publico.ts) e, senão, deste valor.
export const omakases: Omakase[] = [
  { id: 1, slug: 'one', nome: 'Omakase One', img: 'vieira', curta: 'Menu completo em porção única, sem repetições, com seleção feita pelo chef.', descricao: 'A sequência inteira do chef em uma única passagem, no tamanho certo para quem prefere leveza.',
    diferenciais: ['Seleção completa do chef', 'Porção única, sem repetições', 'Sobremesa de cortesia', 'Ideal para pacientes bariátricos e usuários de Mounjaro ou Ozempic'], preco: 129 },
  { id: 2, slug: 'origin', nome: 'Omakase Origin', img: 'sashimi', curta: 'Menu completo com repetições à vontade.', descricao: 'O rodízio completo do chef, para repetir os pratos que mais encantarem.',
    diferenciais: ['Rodízio completo do chef', 'Repetições ilimitadas', 'Todas as iguarias do menu clássico', 'Sobremesa de cortesia'], preco: 219 },
  { id: 3, slug: 'special', nome: 'Omakase Special', img: 'torre', curta: 'Experiência premium com iguarias exclusivas.', descricao: 'Tudo do Origin, somado às iguarias nobres que o chef reserva para as noites especiais.',
    diferenciais: ['Tudo do Omakase Origin', 'Repetições ilimitadas', 'Lagosta e atum bluefin', 'Sobremesa de cortesia'], preco: 319, destaque: true },
];

export const autoridade = ['Mais de 30 anos de alta gastronomia', 'Duas estrelas Michelin', 'Omakase Unlimited Experience'];

export const chef = {
  nome: 'Chef Anderson Haruo Yamaguchi',
  exibicao: 'Chef Haruo Yamaguchi',
  frase: 'Um corte limpo não se aprende. Repete-se, até virar silêncio.',
  curto: 'Entrou numa cozinha aos 13 anos e nunca mais largou o ofício. Aprendeu na Itália, lapidou a tradição japonesa, ensinou na Le Cordon Bleu e conquistou duas estrelas Michelin. Hoje, conduz cada noite no OUE: você confia, ele surpreende.',
  descricao: [
    'Antes de ser referência, foi aprendiz. Aos 13 anos entrou numa cozinha e descobriu ali o que o acompanharia por mais de três décadas: o ofício não perdoa pressa, e só entrega quem repete com humildade. Faltaram recursos, sobrou disciplina. Aos 15, o 3º lugar em um concurso gastronômico mostrou que a mão já era dele.',
    'Foram cerca de quatro anos na Itália, onde ganhou repertório e rigor, e depois a tradição japonesa, onde aprendeu que o essencial mora no detalhe: o ponto do arroz, o tempo do peixe, a precisão de um único corte. O reconhecimento veio em sequência. Em 2004, a Veja o apontou como responsável pela melhor comida japonesa do país. Em 2007, virou referência em sushi para o guia italiano Gambero Rosso. Em 2015 e 2016, recebeu a primeira e a segunda estrela Michelin.',
    'Também ensinou: foi professor convidado de gastronomia japonesa na Le Cordon Bleu. De volta ao Brasil, assinou projetos autorais, como o AHY Prime Sushi, no hotel W São Paulo, e hoje conduz o OUE Sushi com o conceito Omakase Unlimited Experience: você confia a noite ao chef, e ele transforma cada peça em um instante para lembrar.',
  ],
  selos: ['2 estrelas Michelin', 'Gambero Rosso', 'Destaque Veja', 'Le Cordon Bleu'],
  resumo: 'Há mais de três décadas na alta gastronomia, o chef Anderson Haruo une técnica japonesa, rigor e sensibilidade. Foi professor convidado de gastronomia japonesa na Le Cordon Bleu e conduz o conceito Omakase Unlimited Experience no OUE Sushi.',
  destaques: ['Le Cordon Bleu', 'Estrelas Michelin', 'Gambero Rosso', 'Veja'],
  historia: [
    ['Aos 13 anos', 'Entrou na cozinha ainda menino. Cedo entendeu que talento se constrói no balcão, com repetição e humildade.'],
    ['Os desafios', 'Faltou dinheiro, faltou atalho. Não faltou disciplina. Cada obstáculo apertou o padrão em vez de baixá-lo.'],
    ['Aos 15 anos', 'O 3º lugar em um concurso gastronômico foi o primeiro sinal de que aquele jovem tinha mão.'],
    ['Itália', 'Cerca de quatro anos na Itália lhe deram repertório, rigor e um olhar sem fronteiras.'],
    ['Técnica japonesa', 'Voltou-se à tradição japonesa, onde o detalhe é a regra: a faca, o arroz, o tempo do peixe.'],
    ['Le Cordon Bleu', 'Passou adiante o que aprendeu, como professor convidado de gastronomia japonesa na Le Cordon Bleu.'],
    ['De volta ao Brasil', 'Trouxe tudo para casa e criou projetos autorais: o AHY Prime Sushi, no hotel W São Paulo, e o OUE Sushi.'],
  ] as [string, string][],
  tecnicas: [
    ['Ikejime', 'O abate que preserva a textura e o sabor do peixe.'],
    ['Cortes precisos', 'Cada fatia pensada para a espessura e o ponto certos.'],
    ['Niguiri e shari', 'O arroz temperado no ponto, ao lado do peixe.'],
    ['Omakase', 'Confiar no chef: a sequência de pratos é uma conversa conduzida por ele.'],
  ] as [string, string][],
  linha: [
    ['2004', 'Destaque pela Veja como responsável pela melhor comida japonesa do país'],
    ['2007', 'Referência em sushi pelo Guia Italiano Gambero Rosso'],
    ['2015', 'Primeira estrela Michelin'],
    ['2016', 'Segunda estrela Michelin'],
  ] as [string, string][],
  citacao: 'A excelência não está apenas no ingrediente. Está no cuidado com cada detalhe da experiência.',
};

export const como = [
  ['Seleção do chef', 'Você confia o menu ao chef Anderson Haruo, que conduz a noite.'],
  ['Sequência de pratos', 'Os pratos chegam em ordem pensada, no ritmo da mesa.'],
  ['Música ao vivo', 'Luz baixa e música ao vivo para uma noite para ficar.'],
  ['Sobremesa de cortesia', 'Todo omakase termina com uma sobremesa por conta da casa.'],
  ['Cerca de 200 lugares', 'Um salão amplo, com mesas para casais e grupos.'],
  ['Grupos e celebrações', 'Opções para aniversários, encontros e jantares especiais.'],
] as [string, string][];

export const iguarias = [
  ['Atum bluefin', 'Corte nobre, de textura macia e sabor profundo.'],
  ['Lagosta', 'Doce e delicada, em preparos que respeitam o frescor.'],
  ['Wagyu', 'Marmoreio generoso que derrete na boca.'],
  ['King crab', 'Carne suculenta, de sabor marcante.'],
  ['Caviar', 'O toque final de sofisticação.'],
] as [string, string][];

export const bebidas = [
  ['Champagnes e espumantes', ['Veuve Clicquot Brut Rosé', 'Moët & Chandon Brut', 'Chandon Brut']],
  ['Vinhos de destaque', ['Barca Velha Douro 2000', 'Pêra-Manca', 'Château Fonrazade', 'Zuccardi Serie A Chardonnay', 'D.V. Catena Chardonnay', 'Máximo Boschi', 'Sonata Alvarinho']],
  ['Saquês', ['Echigozakura Karakuchi', 'Miyako Homare Dry', "Han'ei"]],
  ['Drinks autorais', ['Akira', 'Gueixa', 'Fuji Alcoólico', 'Natsukashii']],
  ['Cervejas especiais', ['Koi Life', 'Koi Witbier']],
] as [string, string[]][];

// Depoimentos de EXEMPLO (o PRF exige pelo menos 3): troque por depoimentos reais autorizados e remova `exemplo`.
export const depoimentos = [
  { texto: 'Uma noite para lembrar: a luz, a música e cada prato servido com muito cuidado.', quem: 'Cliente do OUE Sushi', ocasiao: 'Aniversário', exemplo: true },
  { texto: 'O omakase é leve, saboroso e a equipe nos fez sentir em casa do começo ao fim.', quem: 'Cliente do OUE Sushi', ocasiao: 'Jantar a dois', exemplo: true },
  { texto: 'Levamos o grupo da empresa e todos saíram encantados com a experiência.', quem: 'Cliente do OUE Sushi', ocasiao: 'Jantar corporativo', exemplo: true },
];

export const eventosTipos = [
  ['Aniversários', 'Comemore com a mesa reunida e uma noite conduzida pelo chef.'],
  ['Jantares corporativos', 'Um jantar para equipes e parceiros, com a atmosfera do OUE.'],
  ['Encontros', 'Reúna amigos e família em torno do omakase.'],
  ['Celebrações privadas', 'Uma noite exclusiva, planejada com a nossa equipe.'],
] as [string, string][];
export const TIPOS_EVENTO = ['Aniversário', 'Jantar corporativo', 'Encontro', 'Celebração privada', 'Outro'] as const;

export type Unidade = { slug: string; nome: string; endereco: string };
// Só o OUE Alphaville está ativo. Para abrir outra unidade, acrescente uma linha aqui: a página Unidades, os formulários
// e o passo "unidade" da reserva aparecem sozinhos quando houver mais de uma.
export const unidades: Unidade[] = [
  { slug: 'alphaville', nome: 'Alphaville', endereco: 'Al. Rio Negro, 585, Alphaville Industrial, Barueri - SP, 06454-000' },
];
export const UNIDADES_FORM = unidades.map(u => u.nome);

export const faqReserva = [
  ['A reserva é confirmada na hora?', 'Ela fica pendente até a equipe confirmar. Você acompanha em Minha conta.'],
  ['Posso cancelar?', 'Sim, em Minha conta, até o horário da reserva. Para mudar a data, cancele e faça outra.'],
  ['Tenho alergia ou restrição alimentar.', 'Informe na etapa de preferências. A equipe avalia as adaptações possíveis.'],
  ['Qual o limite de pessoas?', 'Até 20 pessoas pelo site. Acima disso, ou para eventos, fale com a equipe.'],
  ['Tem espaço para crianças?', 'A casa tem espaço kids e mini cinema. Avise nas observações se vier com crianças.'],
];
export const cancelamento = 'Você pode cancelar a reserva em Minha conta antes do horário marcado. Em caso de não comparecimento sem aviso, a casa pode restringir novas reservas.';

// Horário usado só se o banco estiver fora do ar (mesmo padrão de lib/info.ts).
export const HORARIO_PADRAO: Horario[] = [
  ...[1, 2, 3, 4, 5].map(d => ({ weekday: d, lunch_opens_at: '12:00', lunch_closes_at: '15:00', opens_at: '18:00', closes_at: d === 5 ? '00:00' : '23:00', closed: false })),
  { weekday: 6, lunch_opens_at: null, lunch_closes_at: null, opens_at: '12:00', closes_at: '00:00', closed: false },
  { weekday: 0, lunch_opens_at: null, lunch_closes_at: null, opens_at: '12:00', closes_at: '23:00', closed: false },
];
