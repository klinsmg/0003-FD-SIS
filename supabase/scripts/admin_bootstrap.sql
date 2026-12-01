-- Promover um usuário JÁ EXISTENTE a admin (script manual: NÃO é uma migração).
-- Roles (migração 023): 'admin' = Admin Loja (painel /c113nt3); 'dev' = Admin Dev (painel /br4t5v0, loja + área Dev).
-- Para criar um Dev, troque 'admin' por 'dev' no update abaixo.
--
-- Este arquivo fica em supabase/scripts/, FORA de supabase/migrations/, de propósito: o placeholder :admin_user_id
-- não é SQL válido até ser substituído, então ele quebraria o "supabase db push". Rode só à mão, uma vez.
--
-- COMO USAR
--   1) Crie o usuário pelo painel do Supabase (Authentication > Users > Add user) ou deixe a pessoa se cadastrar
--      pelo site. Este arquivo NÃO cria usuário nem senha. O perfil já nasce como 'customer' (migração 001).
--   2) Copie o UUID do usuário (coluna "UID" em Authentication > Users).
--   3) Substitua o placeholder  :admin_user_id  pelo UUID real, ENTRE ASPAS SIMPLES. Exemplo do formato:
--          where id = '<uuid-copiado-do-painel>'::uuid
--      (apague o ":admin_user_id" e coloque o UUID entre aspas simples; não deixe espaços dentro das aspas)
--      Rode no SQL Editor do Supabase, ou, pelo terminal com psql, passando a variável (o psql já faz a troca):
--          psql "$DATABASE_URL" -v admin_user_id="'<uuid-copiado-do-painel>'" -f supabase/scripts/admin_bootstrap.sql
--   4) Confira o resultado: o comando devolve 1 linha com a role nova. Se devolver 0 linhas, o UUID não existe
--      em public.profiles (confira se copiou certo).
--
-- SEGURANÇA
--   * Só quem tem acesso direto ao banco (SQL Editor, psql ou chave de serviço) consegue rodar isto. Pela API do site
--     ninguém consegue mudar o papel: a coluna role não é editável por usuário nenhum (migração 001).
--   * Nunca grave o UUID real neste arquivo nem o envie ao GitHub: use sempre o placeholder.

update public.profiles
   set role = 'admin'
 where id = :admin_user_id::uuid
returning id, full_name, role;
