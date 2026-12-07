-- No Vault, crie ou atualize github_token com um token exclusivo deste repositório,
-- com Contents: Read and write em calazans17/Inventario-blog. Depois rode no SQL Editor.
-- Para diagnosticar o envio, consulte net._http_response (status 204 = aceito).
begin;

create extension if not exists pg_net with schema extensions;

do $$
begin
  if not exists (select 1 from vault.secrets where name = 'github_token') then
    raise exception 'Configure github_token no Vault antes de instalar o disparo de publicação';
  end if;
end;
$$;

create or replace function public.disparar_deploy()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  token text;
begin
  select decrypted_secret into strict token from vault.decrypted_secrets where name = 'github_token';
  perform net.http_post(
    url := 'https://api.github.com/repos/calazans17/Inventario-blog/dispatches',
    headers := jsonb_build_object(
      'Authorization', 'Bearer ' || token,
      'Accept', 'application/vnd.github+json',
      'User-Agent', 'somos-inventario'
    ),
    body := jsonb_build_object('event_type', 'publicar')
  );
  return null;
exception when others then
  -- O agendamento do GitHub cobre falhas de envio. Preserve a edição da redação.
  raise warning 'Não foi possível enfileirar a publicação do Inventário (SQLSTATE %)', SQLSTATE;
  return null;
end;
$$;

revoke all on function public.disparar_deploy() from public, anon, authenticated;
drop trigger if exists posts_deploy on public.posts;
create trigger posts_deploy after insert or update or delete on public.posts
for each statement execute function public.disparar_deploy();

commit;
