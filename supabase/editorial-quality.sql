-- Campos de autoria usados pela barreira editorial da Redação.
-- Seguro para rodar mais de uma vez; não altera nem apaga postagens existentes.
alter table public.posts add column if not exists author_name text;
alter table public.posts add column if not exists author_bio text;

comment on column public.posts.author_name is 'Nome público de quem assina a matéria';
comment on column public.posts.author_bio is 'Mini biografia exibida junto à assinatura';
