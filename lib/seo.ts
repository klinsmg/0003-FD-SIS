// Dados estruturados (schema.org, JSON-LD). Tudo vem das mesmas fontes que a página mostra: lib/info.ts e o horário do banco.
import { info, site } from '@/lib/info';
import { horariosSchema, type Horario } from '@/lib/regras';

const HORARIO_FIXO = horariosSchema([1, 2, 3, 4, 5].map(d => ({ weekday: d, lunch_opens_at: '12:00', lunch_closes_at: '15:00', opens_at: '18:00', closes_at: d === 5 ? '00:00' : '23:00', closed: false }))
  .concat([{ weekday: 6, lunch_opens_at: '', lunch_closes_at: '', opens_at: '12:00', closes_at: '00:00', closed: false }, { weekday: 0, lunch_opens_at: '', lunch_closes_at: '', opens_at: '12:00', closes_at: '23:00', closed: false }]));

export const restauranteLd = (linhas: Horario[] | null) => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Restaurant', '@id': `${site}/#restaurante`, name: info.nome, url: site,
      description: 'Restaurante japonês de omakase em Alphaville, Barueri-SP, com o chef Anderson Haruo. Reserva de mesa pelo site.',
      image: [`${site}/og.jpg`, `${site}/img/oue/salao.webp`, `${site}/img/oue/sashimi.webp`], logo: `${site}/img/oue/logo.webp`,
      telephone: '+' + info.wa, priceRange: '$$$', servesCuisine: ['Japonesa', 'Sushi', 'Omakase'],
      address: { '@type': 'PostalAddress', streetAddress: info.rua, addressLocality: info.cidade, addressRegion: 'SP', postalCode: info.cep, addressCountry: 'BR' },
      geo: { '@type': 'GeoCoordinates', latitude: -23.5005, longitude: -46.8487 },
      acceptsReservations: `${site}/reserva`, sameAs: [info.insta],
      openingHoursSpecification: (linhas && horariosSchema(linhas).length ? horariosSchema(linhas) : HORARIO_FIXO),
      potentialAction: { '@type': 'ReserveAction', target: { '@type': 'EntryPoint', urlTemplate: `${site}/reserva`, actionPlatform: ['https://schema.org/DesktopWebPlatform', 'https://schema.org/MobileWebPlatform'] } },
    },
    { '@type': 'WebSite', '@id': `${site}/#site`, url: site, name: info.nome, inLanguage: 'pt-BR', publisher: { '@id': `${site}/#restaurante` } },
  ],
});

// Migalhas (BreadcrumbList): Início > página. Uma por página interna indexável.
export const migalhaLd = (nome: string, rota: string) => ({
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Início', item: `${site}/` },
    { '@type': 'ListItem', position: 2, name: nome, item: `${site}${rota}` },
  ],
});

export const json = (o: unknown) => JSON.stringify(o).replace(/</g, '\\u003c');
