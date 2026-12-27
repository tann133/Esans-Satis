"use server";
import { getProduct, getSimilarProducts } from "./catalog";

const MAX_FAVORITES = 50;

// Favorilere göre koku profili ve öneriler.
// - profile: favorilerdeki koku profillerinin ve notaların dağılımı
// - because: "Çünkü X'i beğendiniz" — son eklenen iki favoriye en çok benzeyenler
// - similar: bütün favorilere birden en çok benzeyen esanslar (birden çok favoriye benzeyen öne çıkar)
export async function getFavoriteInsights(slugs) {
  const list = (Array.isArray(slugs) ? slugs : []).filter((s) => typeof s === "string").slice(0, MAX_FAVORITES);
  const details = (await Promise.all(list.map(getProduct))).filter(Boolean);
  if (details.length === 0) return null;

  const favoriteCodes = new Set(details.map((d) => d.code));
  const total = details.length;

  const tally = (keyOf, labelOf) => {
    const map = new Map();
    for (const item of details.flatMap(keyOf)) {
      const entry = map.get(item.value) ?? { value: item.value, label: labelOf(item), count: 0 };
      entry.count += 1;
      map.set(item.value, entry);
    }
    return [...map.values()].sort((a, b) => b.count - a.count);
  };

  const profiles = tally((d) => [d.profile], (p) => p.label).map((p) => ({ ...p, percent: Math.round((p.count / total) * 100) }));
  const notes = tally((d) => [...d.noteLayers.top, ...d.noteLayers.heart, ...d.noteLayers.base], (n) => n.label).slice(0, 8);
  const genders = tally((d) => [{ value: d.gender, label: d.gender }], (g) => g.label);

  const similarLists = await Promise.all(details.map((d) => getSimilarProducts(d.slug, 8)));

  // Birden çok favoriye benzeyen esans daha üstte
  const score = new Map();
  similarLists.forEach((items) => items.forEach((p, i) => {
    if (favoriteCodes.has(p.code)) return;
    const s = score.get(p.code) ?? { product: p, score: 0 };
    s.score += 10 - i;
    score.set(p.code, s);
  }));
  // "Çünkü X'i beğendiniz" bölümleri; aynı esans iki bölümde tekrar etmez
  const shown = new Set(favoriteCodes);
  const because = details.slice(0, 2).map((d, i) => {
    const products = similarLists[i].filter((p) => !shown.has(p.code)).slice(0, 4);
    products.forEach((p) => shown.add(p.code));
    return { source: { slug: d.slug, name: d.name, equivalent: d.equivalent }, products };
  }).filter((b) => b.products.length > 0);

  // Genel öneriler, yukarıdaki bölümlerde gösterilmeyenlerden
  const similar = [...score.values()]
    .filter((s) => !shown.has(s.product.code))
    .sort((a, b) => b.score - a.score)
    .slice(0, 8)
    .map((s) => s.product);

  return { profile: { profiles, notes, genders, total }, because, similar };
}
