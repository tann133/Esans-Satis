import "server-only";
import { products } from "@/data/catalog";
import { notes, noteFamilies, layers } from "@/data/notes";

const familyOf = (value) => noteFamilies.find((f) => f.value === value);
const countFor = (slug) => products.filter((p) => p.notes.includes(slug)).length;

// Nota sözlüğü listesi: her notanın kartı için gereken alanlar ve kaç esansta geçtiği
export async function getNotes() {
  return notes
    .map((n) => ({
      slug: n.slug,
      name: n.name,
      summary: n.summary,
      family: familyOf(n.family),
      layer: { value: n.layer, label: layers[n.layer].label },
      count: countFor(n.slug),
    }))
    .sort((a, b) => a.name.localeCompare(b.name, "tr"));
}

export async function getNoteSlugs() {
  return notes.map((n) => n.slug);
}

// Nota detayı: içerik, uyumlu notalar ve aynı ailedeki diğer notalar
export async function getNote(slug) {
  const n = notes.find((x) => x.slug === slug);
  if (!n) return null;
  const card = (x) => ({ slug: x.slug, name: x.name, summary: x.summary, count: countFor(x.slug), layer: layers[x.layer].label });
  return {
    ...n,
    family: familyOf(n.family),
    layerInfo: { value: n.layer, ...layers[n.layer] },
    count: countFor(n.slug),
    pairs: n.pairsWith.map((s) => notes.find((x) => x.slug === s)).filter(Boolean).map(card),
    sameFamily: notes.filter((x) => x.family === n.family && x.slug !== n.slug).map(card),
  };
}

export { noteFamilies, layers };
