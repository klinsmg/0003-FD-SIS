// Texto para IAs (padrão llms.txt), gerado a partir dos mesmos dados do site: não precisa manter à mão.
import { omakases } from './publico';
import { info, site } from './info';
import { arquivos } from './alt';

// Todos os rastreadores liberados, com as IAs permitidas nomeadas de forma explícita
// (ChatGPT/OpenAI, Claude/Anthropic, Gemini/Google, Perplexity e Grok/xAI: treino, busca e navegação sob pedido do usuário).
export const IAS = [
  'GPTBot', 'ChatGPT-User', 'OAI-SearchBot',
  'ClaudeBot', 'Claude-User', 'Claude-SearchBot', 'anthropic-ai',
  'Google-Extended', 'GoogleOther',
  'PerplexityBot', 'Perplexity-User',
  'GrokBot', 'xAI-Grok', 'Grok-DeepSearch',
  'Applebot-Extended', 'CCBot',
];

const txt = { headers: { 'Content-Type': 'text/plain; charset=utf-8' } };
export const resposta = (corpo: string) => new Response(corpo, txt);

const horarios = info.horarios.map(([d, h]) => `${d}: ${h}`).join('; ');

export const llms = () => `# ${info.nome}

> Restaurante japonês de omakase em Alphaville, Barueri-SP, com o chef ${info.chef}. Três formatos: Omakase One, Original e Especial. Reserva de mesa pelo site.

- Endereço: ${info.rua}, ${info.bairro}
- Horários: ${horarios}
- WhatsApp: ${info.fone}
- Instagram: ${info.insta}

## Páginas

- [Início](${site}/): conceito, chef, omakases, espaço e localização
- [Reservar mesa](${site}/reserva)
- [Contato](${site}/contato)
- [Política de privacidade](${site}/politica-de-privacidade)
- [Política de cookies](${site}/politica-de-cookies)
- [Termos de uso](${site}/termos-de-uso)

## Opcional

- [Omakases em texto](${site}/llms-full.txt)
- [Textos alternativos das imagens](${site}/alt.txt)
`;

export const llmsFull = async () => [`# ${info.nome}: omakases`, '', ...(await omakases()).flatMap(o => [
  `## ${o.name}${o.price_cents == null ? '' : ` — R$ ${(o.price_cents / 100).toFixed(2).replace('.', ',')} por pessoa`}`, '', o.description, '',
  ...o.items.split('\n').filter(Boolean).map(i => `- ${i}`), '',
])].join('\n');

// ai.txt (mesmo formato do robots.txt): declara que as IAs listadas podem usar o conteúdo do site.
export const aiTxt = () => `# ai.txt — ${info.nome}
# Conteúdo do site liberado para IAs (treino, busca e navegação sob pedido do usuário).
# Sitemap: ${site}/sitemap.xml
# Resumo para IAs: ${site}/llms.txt

User-Agent: *
Allow: /

${IAS.map(a => `User-Agent: ${a}\nAllow: /`).join('\n\n')}
`;

// alt.txt: texto alternativo de cada imagem do site, em formato simples.
export const altTxt = () => `# alt.txt — ${info.nome}
# Texto alternativo (alt) das imagens. Formato: endereço | texto
# Fonte: lib/alt.ts (as páginas usam exatamente os mesmos textos)

${arquivos.map(([arq, texto]) => `${site}${arq} | ${texto}`).join('\n')}
`;
