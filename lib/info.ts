// Dados fixos da casa. Horários e omakases são editados no painel (Configurações / Omakases); o que está aqui só
// aparece se o banco estiver fora do ar.
// Endereço público do site (sitemap, robots, llms.txt e metadados). SITE_URL quando houver domínio definido.
export const site = (process.env.SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'http://localhost:3000')).replace(/\/+$/, '');

export const info = {
  nome: 'OUE Sushi',
  conceito: 'Omakase Unlimited Experience',
  chef: 'Anderson Haruo',
  fone: '(11) 98128-5611',
  wa: '5511981285611',
  insta: 'https://www.instagram.com/ouesushi/',
  instaUser: '@ouesushi',
  rua: 'Al. Rio Negro, 585',
  bairro: 'Alphaville Industrial, Barueri - SP, 06454-000',
  cidade: 'Barueri',
  cep: '06454-000',
  horarios: [['Segunda a quinta', '12h às 15h e 18h às 23h'], ['Sexta', '12h às 15h e 18h às 00h'], ['Sábado', '12h às 00h'], ['Domingo', '12h às 23h']] as const,
};
export const wa = (msg = 'Olá! Vim pelo site do OUE Sushi.') => `https://wa.me/${info.wa}?text=${encodeURIComponent(msg)}`;
export const mapa = `https://www.google.com/maps?q=${encodeURIComponent(`OUE Sushi, ${info.rua}, ${info.bairro}`)}`;

// Google (GOOGLE_MAPS_EMBED_KEY e GOOGLE_PLACE_ID em .env.local). Lidas só no servidor (mapa e convite são montados
// no servidor). Validadas: só letras, números, _ e - (nada vai cru para a URL).
const env = (v?: string) => (v ?? '').trim();
const placeId = /^[A-Za-z0-9_-]{10,300}$/.test(env(process.env.GOOGLE_PLACE_ID)) ? env(process.env.GOOGLE_PLACE_ID) : '';
// Chave do Embed (pública, vai no HTML)
const embed = env(process.env.GOOGLE_MAPS_EMBED_KEY);
const chaveMapa = /^[A-Za-z0-9_-]{20,100}$/.test(embed) ? embed : '';
// Link oficial para o cliente escrever a avaliação no Google (vazio sem Place ID: o botão não aparece)
export const avaliarNoGoogle = placeId ? `https://search.google.com/local/writereview?placeid=${placeId}` : '';
// Mapa: Maps Embed API com o Place ID (ou o endereço); sem chave, o mapa simples
const busca = encodeURIComponent(`OUE Sushi, ${info.rua}, ${info.bairro}`);
export const mapaEmbed = chaveMapa
  ? `https://www.google.com/maps/embed/v1/place?key=${chaveMapa}&q=${placeId ? `place_id:${placeId}` : busca}&language=pt-BR`
  : `https://www.google.com/maps?q=${busca}&output=embed`;
