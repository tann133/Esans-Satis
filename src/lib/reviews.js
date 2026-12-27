import "server-only";
import { products } from "@/data/catalog";
import { getReviews } from "./catalog";

// --- Tüm yorumlar ------------------------------------------------------------

// Bütün ürünlerin yorumları, hangi ürüne yazıldığı bilgisiyle
async function allReviews() {
  const lists = await Promise.all(products.map(async (p) => {
    const r = await getReviews(p.slug);
    return r.items.map((item) => ({
      ...item,
      product: { slug: p.slug, code: p.code, name: p.name, equivalent: p.equivalent, quality: p.quality, supplier: p.supplier },
    }));
  }));
  return lists.flat();
}

export const REVIEWS_PAGE_SIZE = 10;


const reviewSorters = {
  yeni: (a, b) => b.isoDate.localeCompare(a.isoDate),
  yuksek: (a, b) => b.rating - a.rating || b.isoDate.localeCompare(a.isoDate),
  dusuk: (a, b) => a.rating - b.rating || b.isoDate.localeCompare(a.isoDate),
};

// state: { puan: [5, 4], sirala: "yeni", sayfa: 1 }
export async function queryReviews(state) {
  const all = await allReviews();
  const filtered = state.puan.length ? all.filter((r) => state.puan.includes(r.rating)) : all;
  const sorted = [...filtered].sort(reviewSorters[state.sirala] ?? reviewSorters.yeni);
  const pageCount = Math.max(1, Math.ceil(sorted.length / REVIEWS_PAGE_SIZE));
  const page = Math.min(state.sayfa, pageCount);

  const round = (v) => Math.round(v * 10) / 10;
  const avg = (list, pick) => (list.length ? round(list.reduce((s, x) => s + pick(x), 0) / list.length) : 0);

  return {
    items: sorted.slice((page - 1) * REVIEWS_PAGE_SIZE, page * REVIEWS_PAGE_SIZE),
    total: sorted.length,
    page,
    pageCount,
    // Özet her zaman bütün yorumlardan hesaplanır (filtreden etkilenmez)
    summary: {
      average: avg(all, (r) => r.rating),
      count: all.length,
      distribution: [5, 4, 3, 2, 1].map((stars) => ({ stars, count: all.filter((r) => r.rating === stars).length })),
    },
  };
}
