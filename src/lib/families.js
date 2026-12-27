import "server-only";
import { products } from "@/data/catalog";
import { notes, noteFamilies, layers } from "@/data/notes";
import { familyContent } from "@/data/families-content";
import { getNotes } from "./notes";

const count = (list) => {
  const map = new Map();
  for (const v of list) map.set(v, (map.get(v) ?? 0) + 1);
  return [...map.entries()].sort((a, b) => b[1] - a[1]);
};

export async function getFamilySlugs() {
  return noteFamilies.map((f) => f.value);
}

// Koku ailesi sayfasının bütün verisi
export async function getFamily(slug) {
  const family = noteFamilies.find((f) => f.value === slug);
  if (!family) return null;

  const familyNotes = notes.filter((n) => n.family === slug);
  const cards = (await getNotes()).filter((n) => n.family.value === slug);
  const productCount = products.filter((p) => p.families.includes(slug)).length;

  // Piramitteki dağılım
  const layerCounts = Object.keys(layers).map((key) => ({ key, ...layers[key], count: familyNotes.filter((n) => n.layer === key).length }));
  const dominantLayer = [...layerCounts].sort((a, b) => b.count - a.count)[0];

  // En sık geçen karakter sözcükleri ve mevsimler
  const characters = count(familyNotes.flatMap((n) => n.character.map((c) => c.toLocaleLowerCase("tr-TR")))).slice(0, 8).map(([c]) => c);
  const seasons = count(familyNotes.flatMap((n) => n.seasons)).slice(0, 2).map(([s]) => s);

  // Uyumlu aileler: bu ailenin notalarının "uyumlu notalar"ının ait olduğu diğer aileler
  const familyOf = Object.fromEntries(notes.map((n) => [n.slug, n.family]));
  const related = count(familyNotes.flatMap((n) => n.pairsWith.map((s) => familyOf[s])).filter((f) => f && f !== slug))
    .slice(0, 4)
    .map(([value]) => noteFamilies.find((f) => f.value === value))
    .filter(Boolean)
    .map((f) => ({ ...f, noteCount: notes.filter((n) => n.family === f.value).length }));

  return {
    ...family,
    content: familyContent[slug] ?? null,
    noteCount: familyNotes.length,
    productCount,
    layerCounts,
    dominantLayer,
    characters,
    seasons,
    related,
    cards,
    others: noteFamilies.filter((f) => f.value !== slug).map((f) => ({ ...f, noteCount: notes.filter((n) => n.family === f.value).length })),
  };
}
