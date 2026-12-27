import "server-only";
import { collectionOptions } from "@/data/catalog";
import { queryCatalog } from "./catalog";
import { parseParams } from "./catalog-params";

// Ana sayfadaki "Öne çıkan esanslar" sekmeleri: esanslar sayfasındaki "Seçkiler" filtresiyle aynı seçenekler.
// Her sekme, o seçkideki esansların önerilen sıradaki ilk `limit` tanesini gösterir.
export async function getCollectionShowcase(limit = 10) {
  const state = parseParams({});
  const groups = await Promise.all(
    collectionOptions.map(async (o) => {
      const { items } = await queryCatalog(state, { secki: [o.value] });
      return { id: o.value, title: o.label, href: `/esanslar/parfum?secki=${o.value}`, products: items.slice(0, limit) };
    }),
  );
  // "Çok satanlar" ilk sekme ve varsayılan seçili sekme; diğerleri filtredeki sırayla
  const FIRST = "cok-satan";
  return groups
    .filter((g) => g.products.length > 0)
    .sort((a, b) => (a.id === FIRST ? -1 : b.id === FIRST ? 1 : 0));
}

// Ana sayfadaki "Kokuya göre keşfet" kutuları: her koku ailesindeki esans sayısı katalogdan
export async function withFamilyCounts(profiles) {
  const { counts } = await queryCatalog(parseParams({}));
  return profiles.map((p) => {
    const value = new URL(p.href, "http://x").searchParams.get("profil");
    return { ...p, count: counts.profil?.[value] ?? 0 };
  });
}
