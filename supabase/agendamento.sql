-- Em instalações existentes, aplique no SQL Editor. Editores continuam vendo as agendadas.
alter policy "posts: leitura" on public.posts
using ((rascunho = false and date <= now()) or public.is_editor());
