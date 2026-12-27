// Ek notaların kısa yazımı için yardımcılar. Her not tek satırlık bir diziyle tanımlanır:
// [ad, aile, katman, karakter, kısa tanım, açıklama, uyumlu notalar, mevsim, kaynak, menşei, elde ediliş]
//   aile: noteFamilies değerleri · katman: t (üst), h (kalp), b (alt)
//   karakter ve uyumlu notalar: virgülle ayrılmış · mevsim: i (ilkbahar), y (yaz), s (sonbahar), k (kış)

export function slugify(text) {
  return text
    .toLocaleLowerCase("tr-TR")
    .replace(/ç/g, "c").replace(/ğ/g, "g").replace(/ı/g, "i").replace(/ö/g, "o").replace(/ş/g, "s").replace(/ü/g, "u")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

const LAYERS = { t: "top", h: "heart", b: "base" };
const SEASONS = { i: "İlkbahar", y: "Yaz", s: "Sonbahar", k: "Kış" };
const list = (text) => text.split(",").map((s) => s.trim()).filter(Boolean);

export function note([name, family, layer, character, summary, description, pairs, seasons, source, origin, method]) {
  return {
    slug: slugify(name),
    name,
    family,
    layer: LAYERS[layer],
    // Kaynağı yazılmamış notalar moleküllerle oluşturulan akorlardır (ayrıntı: notes-sources.js)
    source: source ?? "Moleküllerle oluşturulan akor",
    origin: origin ?? "Laboratuvarda oluşturulur",
    method: method ?? "Moleküllerin harmanlanması (akor)",
    // Her karakter sözcüğü büyük harfle başlar ("Tatlı, sulu" → "Tatlı", "Sulu")
    character: list(character).map((c) => c.charAt(0).toLocaleUpperCase("tr-TR") + c.slice(1)),
    summary,
    description: [description],
    pairsWith: list(pairs).map(slugify),
    seasons: [...seasons].map((s) => SEASONS[s]),
  };
}

// Menşeiye göre ayrılan notalar (ör. "Kalabriya bergamotu"): temel notanın bilgilerini alır, kendi tanımını ekler
export function variant(base, [name, origin, summary, description]) {
  return {
    ...base,
    slug: slugify(name),
    name,
    origin,
    summary,
    description: [description, ...base.description.slice(0, 1)],
  };
}
