# OUE Sushi — site e reservas

Next.js 16 (App Router) + TypeScript + Tailwind v4 + CSS · Supabase (Postgres com RLS e Auth).

## Comandos
`npm install` · `npm run dev` · `npm run build` (pare o servidor antes) · `npm test` (unitários + banco em memória)

## Como funciona
- **Cliente:** conhece a casa, reserva mesa em `/reserva` (login Google) e acompanha/cancela em `/conta`.
- **Loja:** confirma reservas, edita os 3 omakases (nome, preço, descrição, disponibilidade) e os horários.
- **Dev:** tudo da Loja + chave **Entregas (delivery)** em Configurações. Desligada (padrão), pedidos, cozinha e
  entregador respondem 404 e o banco recusa pedidos.

## Onde editar
- `lib/info.ts`: contato e endereço. `lib/publico.ts`: omakases de reserva (sem banco).
- `app/tema.css`: cores e fontes. `public/img/oue/`: fotos (textos alternativos em `lib/alt.ts`).

## Banco
Ver `supabase/README.md`. Use um projeto Supabase próprio da OUE.

## Pendências antes de publicar
Preços dos omakases e horários confirmados pelo dono · fotos em alta e foto do chef · razão social, CNPJ e canal de
privacidade nas páginas legais e no `security.txt` · direito de uso das imagens.
