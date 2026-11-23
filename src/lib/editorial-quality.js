// Regras objetivas usadas tanto pela Redação quanto pelo site público.
// Elas não tentam julgar a qualidade jornalística: impedem apenas problemas
// mensuráveis (página vazia, metadados ausentes e texto repetido).
export const MIN_PUBLISH_WORDS = 250;
export const MIN_TEXT_BLOCKS = 2;

export const blocksText = (blocos = []) => blocos
  .map((bloco) => [
    bloco.texto,
    bloco.titulo,
    bloco.pergunta,
    bloco.resposta,
    bloco.nome,
    bloco.legenda,
    ...(bloco.itens ?? []),
  ].filter(Boolean).join(" "))
  .join(" ");

export const normalizeEditorialText = (text = "") => text
  .toLocaleLowerCase("pt-BR")
  .normalize("NFD")
  .replace(/[\u0300-\u036f]/g, "")
  .replace(/https?:\/\/\S+/g, " ")
  .replace(/[^a-z0-9]+/g, " ")
  .trim();

export const editorialWordCount = (blocos = []) => normalizeEditorialText(blocksText(blocos)).split(/\s+/).filter(Boolean).length;
export const substantiveBlockCount = (blocos = []) => blocos.filter((bloco) => {
  if (["texto", "dica", "trecho"].includes(bloco.tipo)) return normalizeEditorialText(bloco.texto).split(/\s+/).filter(Boolean).length >= 20;
  if (bloco.tipo === "pergunta") return normalizeEditorialText(`${bloco.pergunta ?? ""} ${bloco.resposta ?? ""}`).split(/\s+/).filter(Boolean).length >= 20;
  if (bloco.tipo === "lista") return (bloco.itens ?? []).filter(Boolean).length >= 3;
  return false;
}).length;

export function publicationProblems(post) {
  const problems = [];
  if (editorialWordCount(post.blocos) < MIN_PUBLISH_WORDS) problems.push(`corpo com menos de ${MIN_PUBLISH_WORDS} palavras`);
  if (substantiveBlockCount(post.blocos) < MIN_TEXT_BLOCKS) problems.push(`menos de ${MIN_TEXT_BLOCKS} blocos substanciais`);
  if (!post.imageAlt?.trim()) problems.push("imagem de capa sem descrição");
  if (!post.imageCredit?.trim()) problems.push("imagem de capa sem crédito");
  if (!post.seoTitle?.trim()) problems.push("título SEO ausente");
  if (!post.seoDescription?.trim()) problems.push("descrição SEO ausente");
  if (!post.authorName?.trim()) problems.push("autoria ausente");
  if (!post.authorBio?.trim()) problems.push("biografia da autoria ausente");
  return problems;
}

// Para o acervo antigo, só usamos falhas graves e inequívocas. Os requisitos
// editoriais mais novos aparecem no painel, mas não removem centenas de URLs
// do índice de uma vez apenas porque ainda não foram preenchidos.
export function indexingProblems(post) {
  const problems = [];
  if (editorialWordCount(post.blocos) < MIN_PUBLISH_WORDS) problems.push(`corpo com menos de ${MIN_PUBLISH_WORDS} palavras`);
  if (!normalizeEditorialText(blocksText(post.blocos))) problems.push("corpo vazio");
  return problems;
}

export const duplicateKey = (post) => normalizeEditorialText(blocksText(post.blocos));

export function duplicateOf(post, others = []) {
  const key = duplicateKey(post);
  if (key.split(/\s+/).length < 80) return null;
  return others.find((candidate) => candidate.slug !== post.slug && duplicateKey(candidate.data ?? candidate) === key) ?? null;
}

export function textSimilarity(first, second) {
  const a = new Set(normalizeEditorialText(first).split(/\s+/).filter((word) => word.length > 3));
  const b = new Set(normalizeEditorialText(second).split(/\s+/).filter((word) => word.length > 3));
  if (a.size < 50 || b.size < 50) return 0;
  const common = [...a].filter((word) => b.has(word)).length;
  return common / (a.size + b.size - common);
}
