import "server-only";
import {
  products, PAGE_SIZE, priceGramsFor, CARD_GRAMS,
  categoryOptions, genderOptions, profileOptions, familyOptions, noteOptions, brandOptions,
  collectionOptions, qualityOptions, supplierOptions, seasonOptions,
} from "@/data/catalog";
import { LIST_KEYS } from "./catalog-params";

// Filtre grupları — paneldeki sıra (site-scope §6). `searchable`: grup içinde arama kutusu.
export const filterGroups = [
  { key: "kategori", title: "Kategori", options: categoryOptions, values: (p) => [p.category] },
  { key: "cinsiyet", title: "Cinsiyet", options: genderOptions, values: (p) => [p.gender] },
  { key: "profil", title: "Koku Aileleri", options: familyOptions, values: (p) => p.families },
  { key: "nota", title: "Notalar", options: noteOptions, values: (p) => p.notes, searchable: true },
  { key: "marka", title: "Parfüm Markası", options: brandOptions, values: (p) => [p.brandSlug], searchable: true },
  { key: "secki", title: "Seçkiler", options: collectionOptions, values: (p) => p.collections },
  { key: "kalite", title: "Kalite", options: qualityOptions, values: (p) => [p.qualitySlug] },
  { key: "firma", title: "Esans Firması", options: supplierOptions, values: (p) => [p.supplierSlug] },
  { key: "mevsim", title: "Mevsim", options: seasonOptions, values: (p) => p.seasons },
];

const groupByKey = Object.fromEntries(filterGroups.map((g) => [g.key, g]));
// Aramada nota adları Türkçe haliyle eşleşsin diye (ör. "pembe-biber" → "Pembe biber")
const noteLabel = Object.fromEntries(noteOptions.map((o) => [o.value, o.label]));
const filterPrice = (p, grams) => p.prices[grams];

// `skip`: sayım yaparken o grubun kendi seçimi yok sayılır (seçeneklerin kaç sonuç vereceği görünsün)
function matches(p, state, skip, grams) {
  for (const key of LIST_KEYS) {
    if (key === skip || state[key].length === 0) continue;
    const values = groupByKey[key].values(p);
    if (!state[key].some((v) => values.includes(v))) return false;
  }
  if (skip !== "fiyat") {
    const price = filterPrice(p, grams);
    if (state.fiyat.min != null && price < state.fiyat.min) return false;
    if (state.fiyat.max != null && price > state.fiyat.max) return false;
  }
  if (skip !== "stokta" && state.stokta && !p.inStock) return false;
  if (state.ara) {
    const q = state.ara.toLocaleLowerCase("tr-TR");
    const haystack = [p.name, p.equivalent.brand, p.equivalent.name, p.code, p.supplier, p.quality, ...p.notes.map((n) => noteLabel[n] ?? n)]
      .join(" ")
      .toLocaleLowerCase("tr-TR");
    if (!haystack.includes(q)) return false;
  }
  return true;
}

const sorters = {
  onerilen: (a, b) => a.featuredRank - b.featuredRank,
  "yeni-cikanlar": (a, b) => b.releaseYear - a.releaseYear,
  "son-eklenenler": (a, b) => b.addedAt.localeCompare(a.addedAt),
  "fiyat-artan": (a, b) => a.prices[CARD_GRAMS] - b.prices[CARD_GRAMS],
  "fiyat-azalan": (a, b) => b.prices[CARD_GRAMS] - a.prices[CARD_GRAMS],
  degerlendirme: (a, b) => b.reviews - a.reviews,
};

// Kartın beklediği biçim
const toCard = (p) => ({
  code: p.code,
  slug: p.slug,
  name: p.name,
  equivalent: p.equivalent,
  quality: p.quality,
  supplier: p.supplier,
  gender: { kadin: "Kadın", erkek: "Erkek", unisex: "Unisex" }[p.gender],
  price: p.prices[CARD_GRAMS],
  oldPrice: p.oldPrices?.[CARD_GRAMS],
  rating: p.rating,
  reviews: p.reviews,
  label: p.label,
  inStock: p.inStock,
  image: p.image,
});

// Sayfanın ön filtresi (preset) kullanıcının seçimlerinden ayrı ve "ve" ile uygulanır:
// İndirimdekiler sayfasında "Yüksek performanslı" seçilirse ikisini birden taşıyanlar gelir.
const matchesPreset = (p, preset) =>
  Object.entries(preset).every(([key, values]) => values.some((v) => groupByKey[key].values(p).includes(v)));

// Supabase bağlanınca bu fonksiyon tablo sorgusuna dönüşecek; dönüş biçimi aynı kalmalı.
export async function queryCatalog(state, preset = {}) {
  const grams = priceGramsFor(preset);
  const base = products.filter((p) => matchesPreset(p, preset));
  const results = base.filter((p) => matches(p, state, undefined, grams)).sort(sorters[state.sirala] ?? sorters.onerilen);
  const total = results.length;
  const pageCount = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const page = Math.min(state.sayfa, pageCount);

  const counts = {};
  for (const g of filterGroups) {
    const pool = base.filter((p) => matches(p, state, g.key, grams));
    counts[g.key] = Object.fromEntries(g.options.map((o) => [o.value, pool.filter((p) => g.values(p).includes(o.value)).length]));
  }
  counts.stokta = base.filter((p) => matches(p, state, "stokta", grams) && p.inStock).length;

  const allPrices = base.map((p) => filterPrice(p, grams));

  return {
    items: results.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE).map(toCard),
    total,
    page,
    pageCount,
    counts,
    priceBounds: allPrices.length ? { min: Math.min(...allPrices), max: Math.max(...allPrices) } : { min: 0, max: 0 },
  };
}

export async function countCatalog(state, preset = {}) {
  return products.filter((p) => matchesPreset(p, preset) && matches(p, state, undefined, priceGramsFor(preset))).length;
}

export async function featuredProducts(limit = 4) {
  return [...products].sort(sorters.onerilen).slice(0, limit).map(toCard);
}

// Filtre gruplarının istemciye gidecek hali (fonksiyonsuz)
export const filterGroupsForClient = filterGroups.map(({ key, title, options, searchable }) => ({ key, title, options, searchable: !!searchable }));

// --- Ürün detayı -------------------------------------------------------------

const labelOf = (options, value) => options.find((o) => o.value === value)?.label ?? value;

export async function getProductSlugs() {
  return products.map((p) => p.slug);
}

// Detay sayfasının ihtiyaç duyduğu her şey tek nesnede
export async function getProduct(slug) {
  const p = products.find((x) => x.slug === slug);
  if (!p) return null;
  return {
    ...toCard(p),
    description: p.description,
    category: { value: p.category, label: labelOf(categoryOptions, p.category) },
    profile: { value: p.profile, label: labelOf(profileOptions, p.profile) },
    seasons: p.seasons.map((s) => labelOf(seasonOptions, s)),
    supplier: p.supplier,
    perfumer: p.perfumer,
    origin: p.origin,
    timeOfDay: p.timeOfDay,
    noteLayers: p.noteLayers,
    documents: p.documents,
    // Gramaj seçici: her gramajın fiyatı, indirimli ise eski fiyatı ve stok durumu
    variants: p.grams.map((g) => ({
      grams: g,
      price: p.prices[g],
      oldPrice: p.oldPrices?.[g] ?? null,
      inStock: p.stock[g],
    })),
  };
}

// Aynı parfümün farklı firma veya kalitedeki esansları
export async function getOtherEquivalents(slug) {
  const p = products.find((x) => x.slug === slug);
  return products.filter((x) => x.perfumeKey === p.perfumeKey && x.slug !== slug).map((x) => ({ ...toCard(x), supplier: x.supplier }));
}

// Benzer esanslar: aynı koku profili ve ortak notalar
export async function getSimilarProducts(slug, limit = 4) {
  const p = products.find((x) => x.slug === slug);
  return products
    .filter((x) => x.slug !== slug && x.perfumeKey !== p.perfumeKey)
    .map((x) => ({ x, score: (x.profile === p.profile ? 3 : 0) + x.notes.filter((n) => p.notes.includes(n)).length }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score || a.x.featuredRank - b.x.featuredRank)
    .slice(0, limit)
    .map(({ x }) => toCard(x));
}

const reviewTexts = [
  "Orijinaline çok yakın. Kalıcılığı beklediğimden iyi çıktı, ikinci kez aldım.",
  "%20 oranla hazırladım, iki hafta demlendikten sonra çok güzel oturdu.",
  "Kargo hızlıydı, belgeler sitede açıkça duruyor. Yayılımı biraz daha az ama çok temiz bir koku.",
  "Açılışı orijinalinden biraz daha keskin, birkaç dakika sonra aynı kokuya dönüyor.",
  "Kolonya olarak da denedim, %5 oranla çok ferah oldu.",
];
const reviewNames = ["Ayşe K.", "Mehmet T.", "Zeynep A.", "Burak D.", "Elif S."];
const dateFormatter = new Intl.DateTimeFormat("tr-TR", { day: "numeric", month: "long", year: "numeric" });
// Örnek veri: her yorum için ürüne ve sıraya göre değişen bir tarih (2026)
const reviewDate = (n, i) => {
  const d = new Date(Date.UTC(2026, 10 - i * 2 - (n % 2), 1 + ((n * 3 + i * 7) % 28)));
  return { iso: d.toISOString().slice(0, 10), label: dateFormatter.format(d) };
};

// Yorumlar: puan özeti, ek puanlar (5 üzerinden) ve son yorumlar
export async function getReviews(slug) {
  const p = products.find((x) => x.slug === slug);
  const n = products.indexOf(p);
  const round = (v) => Math.round(v * 10) / 10;
  const items = p.reviews === 0 ? [] : reviewTexts.slice(0, Math.min(3 + (n % 3), p.reviews)).map((text, i) => ({
    id: `${p.code}-${i}`,
    name: reviewNames[(n + i) % reviewNames.length],
    date: reviewDate(n, i).label,
    isoDate: reviewDate(n, i).iso,
    rating: Math.min(5, Math.max(3, Math.round(p.rating + (i % 2 ? -0.6 : 0.4)))),
    grams: p.grams[(n + i) % 3],
    text,
    reply: i === 0 && n % 5 === 0 ? "Güzel yorumunuz için teşekkür ederiz. Demlendirme süresi kokunun oturması için gerçekten önemli." : null,
  }));
  return {
    average: p.rating,
    count: p.reviews,
    scores: [
      { label: "Kalıcılık", value: round(Math.min(5, p.rating - 0.2)) },
      { label: "Yayılım", value: round(Math.min(5, p.rating - 0.4)) },
      { label: "Benzerlik", value: round(Math.min(5, p.rating + 0.1)) },
    ],
    items,
  };
}
