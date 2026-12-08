// Revisão editorial de 8/12. A Redação recebe esses blocos e os grava normalmente
// ao salvar. Uma edição posterior tem precedência, inclusive se remover as fontes.
const revisao = "2026-12-08T12:36:59Z";
const fontes = new Map(Object.entries({
  "maquiagem-dark-sexta-feira-13-tutorial": [
    "[Maybelline — técnica para esfumar lápis e sombra preta](https://www.maybelline.com/makeup-tips/eye/eyeliner-makeup-tutorials/black-smokey-eye-tutorial)",
    "[Anvisa — como escolher cosméticos para a área dos olhos e reconhecer reações adversas](https://www.gov.br/anvisa/pt-br/assuntos/fiscalizacao-e-monitoramento/informes-de-seguranca/informe-de-seguranca-ggmon-no-01-2024-cosmetovigilancia)",
  ],
  "gloss-lip-oil-lip-balm-diferencas-como-escolher": [
    "[Maybelline — diferenças de acabamento e uso entre gloss e balm](https://www.maybelline.com.br/dicas-de-maquiagem/labios/gloss/diferencas-entre-lip-balm-e-gloss-labial)",
    "[Clarins — exemplos de óleos labiais e suas texturas](https://www.clarins.com.br/maquiagem/labios/lip-oils)",
    "[Academia Americana de Dermatologia — ingredientes e cuidados para lábios ressecados](https://www.aad.org/public/everyday-care/skin-care-basics/dry/heal-dry-chapped-lips)",
  ],
  "sexta-feira-13-melhores-jogos-terror-jogar-2026": [
    "[PlayStation — a missão de Leon no remake de Resident Evil 4](https://www.playstation.com/pt-br/games/resident-evil-4-remake/)",
    "[Konami — a carta que leva James Sunderland a Silent Hill](https://www.konami.com/games/eu/en/products/silenthill2r/)",
    "[Kinetic Games — como funciona a investigação em equipe em Phasmophobia](https://www.kineticgames.co.uk/phasmophobia)",
    "[Remedy — protagonistas e proposta de Alan Wake 2](https://www.alanwake.com/story/alan-wake-2-faq/)",
    "[Electronic Arts — Isaac Clarke e a nave Ishimura em Dead Space](https://www.ea.com/games/dead-space/dead-space)",
  ],
  "jogos-anos-2000-nostalgia": [
    "[Rockstar Games — a história de CJ em GTA: San Andreas](https://www.rockstargames.com/games/sanandreas)",
    "[Electronic Arts — The Sims e The Sims 2 na coleção de aniversário](https://www.ea.com/pt-br/games/the-sims/the-sims-25th-anniv-edition)",
    "[Nintendo — ficha de Need for Speed: Underground 2 para GameCube](https://www.nintendo.com/en-gb/Games/Nintendo-GameCube/Need-For-Speed-Underground-2-268478.html)",
    "[The Pokémon Company — Ruby e Sapphire e a região de Hoenn](https://www.pokemon.com/us/pokemon-video-games/pokemon-ruby-version-and-pokemon-sapphire-version/)",
    "[PlayStation — a estreia de God of War no PS2](https://www.playstation.com/pt-br/playstation-history/2000-ps2-psp/)",
    "[Nintendo — Ilha Delfino e FLUDD em Super Mario Sunshine](https://www.nintendo.com/jp/character/mario/en/history/sunshine/index.html)",
    "[Harmonix — os primeiros jogos da série Guitar Hero](https://www.harmonixmusic.com/past-games)",
  ],
}));

export function aplicarFontesDosGuias(post) {
  const itens = fontes.get(post.slug);
  if (!itens || !Array.isArray(post.blocos) || Date.parse(post.updated_at) >= Date.parse(revisao)) return post;
  const blocos = [...post.blocos];
  if (blocos.some(b => b.tipo === "subtitulo" && /^fontes\b/i.test(b.texto.trim()))) return post;
  const leiaTambem = blocos.findIndex(b => b.tipo === "subtitulo" && /^leia também\b/i.test(b.texto.trim()));
  blocos.splice(leiaTambem < 0 ? blocos.length : leiaTambem, 0,
    { tipo: "subtitulo", texto: "Fontes" }, { tipo: "lista", itens: [...itens], numerada: false });
  return { ...post, blocos, updated_at: revisao };
}
