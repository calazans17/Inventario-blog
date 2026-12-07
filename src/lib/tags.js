export const tagSlug = (tag) => tag.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const stopWords = new Set(["a", "as", "com", "da", "das", "de", "do", "dos", "e", "em", "na", "nas", "no", "nos", "o", "os", "ou", "para", "pela", "pelo", "por", "que", "um", "uma"]);
const shortNames = new Set(["pc", "ia", "tv", "vr", "hq", "3d"]);

export function cleanTags(tags = []) {
  const seen = new Set();
  return tags.map((tag) => tag.trim()).filter((tag) => {
    const key = tagSlug(tag);
    if (!key || seen.has(key) || stopWords.has(key) || (key.length < 3 && !shortNames.has(key))) return false;
    seen.add(key);
    return true;
  });
}
