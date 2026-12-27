import { perfumeBrands } from "./brands";
import { notes as noteDictionary, noteFamilies } from "./notes";

// Katalog için örnek veri ve filtre tanımları. Supabase bağlanınca `products` tablodan gelecek;
// filtre seçenekleri (label/value) aynı kalabilir.

export const PAGE_SIZE = 24;
// Fiyat filtresi bu gramajın fiyatına göre çalışır
export const PRICE_FILTER_GRAMS = 50;
// Kartlarda gösterilen fiyat
export const CARD_GRAMS = 30;
// "Yeni çıkanlar": muadil parfümün çıkış yılı bu yıldan itibaren (örnek veride liste dolu görünsün diye geniş tutuldu)
export const NEW_RELEASE_FROM_YEAR = 2020;
// "Son eklenenler": kataloğa bu tarihten sonra eklenenler
export const RECENTLY_ADDED_FROM = "2026-10-01";

export const categoryOptions = [
  { value: "parfum", label: "Parfüm esansı", title: "Parfüm esansları", text: "Dilediğiniz parfümü saf esansı ile kendiniz yapın." },
  // hiddenFilters: bu kategorinin sayfasında gösterilmeyen filtre grupları
  // filterOptions: bir grupta yalnızca bu seçenekler gösterilir (ör. Seçkiler)
  { value: "kolonya", label: "Kolonya esansı", title: "Kolonya esansları", text: "Ferah, hafif ve günlük kullanıma uygun.", priceGrams: 100, hiddenFilters: ["cinsiyet", "marka", "mevsim", "nota"], filterOptions: { secki: ["son-eklenen", "cok-satan", "indirim"] } },
  { value: "oda-kokusu", label: "Oda kokusu esansı", title: "Oda kokusu esansları", text: "Difüzör, mum ve sprey için yoğun esanslar.", priceGrams: 100, hiddenFilters: ["cinsiyet", "marka", "mevsim", "nota"], filterOptions: { secki: ["son-eklenen", "cok-satan", "indirim"] } },
];

// Fiyat filtresinin gramajı: tek kategoriye ait sayfada o kategorinin değeri (kolonya, oda kokusu: 100 gr)
export const priceGramsFor = (preset = {}) =>
  (preset.kategori?.length === 1 && categoryOptions.find((c) => c.value === preset.kategori[0])?.priceGrams) || PRICE_FILTER_GRAMS;


export const genderOptions = [
  { value: "kadin", label: "Kadın" },
  { value: "erkek", label: "Erkek" },
  { value: "unisex", label: "Unisex" },
];

export const profileOptions = [
  { value: "odunsu", label: "Odunsu" },
  { value: "ciceksi", label: "Çiçeksi" },
  { value: "baharatli", label: "Baharatlı" },
  { value: "ferah", label: "Ferah" },
  { value: "oryantal", label: "Oryantal" },
  { value: "gurme", label: "Gurme" },
];

// Nota filtresi: nota sözlüğündeki bütün notalar (alfabetik)
export const noteOptions = noteDictionary
  .map((n) => ({ value: n.slug, label: n.name }))
  .sort((a, b) => a.label.localeCompare(b.label, "tr"));

// Koku aileleri filtresi: nota sözlüğündeki aileler
export const familyOptions = noteFamilies.map((f) => ({ value: f.value, label: f.label }));

// Eski koku profili değerlerinin karşılık geldiği aile
const PROFILE_FAMILY = { odunsu: "odunsu", ciceksi: "ciceksi", baharatli: "baharatli", gurme: "gurme", ferah: "narenciye", oryantal: "amber" };
const familyOfNote = Object.fromEntries(noteDictionary.map((n) => [n.slug, n.family]));

// Kısaltmalar büyük harf, kelimeler cümle düzeninde (site-scope §3)
export const qualityOptions = ["TOP", "DELUX", "FORTE", "EG", "TT", "Medium price", "High price"].map((label) => ({ value: slugify(label), label }));

// Esans firmaları — filtre seçenekleri ve örnek ürünler bu listeyi kullanır
export const suppliers = ["EPS Fragrance", "MG Gülçiçek", "CPL Aromas", "CBR Fragrance", "IFF", "Luzi", "Seluz"];
export const supplierOptions = suppliers.map((label) => ({ value: slugify(label), label }));

export const seasonOptions = [
  { value: "ilkbahar", label: "İlkbahar" },
  { value: "yaz", label: "Yaz" },
  { value: "sonbahar", label: "Sonbahar" },
  { value: "kis", label: "Kış" },
];

// "Outlet" seçki olarak gösterilmez; outlet ürünleri /outlet sayfasında (ön filtre olarak çalışmaya devam eder)
export const collectionOptions = [
  { value: "begenilen", label: "Genel beğenisi yüksek" },
  { value: "cok-satan", label: "Çok satanlar" },
  { value: "indirim", label: "İndirimdekiler" },
  { value: "designer", label: "Tasarımcı kokular" },
  { value: "nis", label: "Niş kokular" },
  { value: "yeni-cikan", label: "Yeni çıkanlar" },
  { value: "son-eklenen", label: "Son eklenenler" },
];

export const sortOptions = [
  { value: "onerilen", label: "Önerilen" },
  { value: "yeni-cikanlar", label: "Yeni çıkanlar" },
  { value: "son-eklenenler", label: "Son eklenenler" },
  { value: "fiyat-artan", label: "Fiyat: düşükten yükseğe" },
  { value: "fiyat-azalan", label: "Fiyat: yüksekten düşüğe" },
  { value: "degerlendirme", label: "En çok değerlendirilen" },
];

export function slugify(text) {
  return text
    .toLocaleLowerCase("tr-TR")
    .replace(/ç/g, "c").replace(/ğ/g, "g").replace(/ı/g, "i").replace(/ö/g, "o").replace(/ş/g, "s").replace(/ü/g, "u")
    // Diğer aksanlı harfler aksansız haline (ör. "Hermès" → "hermes", "Chloé" → "chloe")
    .normalize("NFD").replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

// --- Örnek ürünler -----------------------------------------------------------

const perfumes = [
  ["Tom Ford", "Bitter Peach", "Şeftalili akşam", "unisex", "gurme", ["Şeftali", "Vanilya", "Sandal ağacı"], ["sonbahar", "kis"], 2020],
  ["Dior", "Sauvage Elixir", "Jumpman Man Elixir", "erkek", "baharatli", ["Lavanta", "Bergamot", "Amber"], ["sonbahar", "kis"], 2021],
  ["Yves Saint Laurent", "Libre", "Ultra Love", "kadin", "ciceksi", ["Lavanta", "Portakal çiçeği", "Vanilya"], ["ilkbahar", "sonbahar"], 2019],
  ["Creed", "Aventus", "Odunsu akşam", "erkek", "odunsu", ["Bergamot", "Paçuli", "Misk"], ["ilkbahar", "yaz"], 2010],
  ["Kayali", "Vanilla 28", "Beyaz misk", "kadin", "gurme", ["Vanilya", "Amber", "Tonka"], ["sonbahar", "kis"], 2018],
  ["Jo Malone", "Wood Sage & Sea Salt", "Deniz tuzu ve adaçayı", "unisex", "ferah", ["Bergamot", "Limon", "Vetiver"], ["ilkbahar", "yaz"], 2014],
  ["Gucci", "Bloom", "Gece yasemini", "kadin", "ciceksi", ["Yasemin", "Gül", "İris"], ["ilkbahar"], 2017],
  ["Hermès", "Terre d'Hermès", "Bergamot ve deri", "erkek", "odunsu", ["Bergamot", "Vetiver", "Sedir"], ["ilkbahar", "sonbahar"], 2006],
  ["Tom Ford", "Tobacco Vanille", "Amber ve tütün", "unisex", "oryantal", ["Tütün", "Vanilya", "Tonka"], ["kis"], 2007],
  ["Chanel", "Coco Mademoiselle", "Pembe biber", "kadin", "ciceksi", ["Pembe biber", "Gül", "Paçuli"], ["ilkbahar", "sonbahar"], 2001],
  ["Montale", "Intense Cafe", "Oud ve gül", "unisex", "oryantal", ["Kahve", "Gül", "Oud"], ["sonbahar", "kis"], 2013],
  ["M. Francis Kurkdjian", "Baccarat Rouge 540", "Gece kehribarı", "unisex", "oryantal", ["Amber", "Sedir", "Misk"], ["sonbahar", "kis"], 2015],
  ["Le Labo", "Santal 33", "Sandal ağacı", "unisex", "odunsu", ["Sandal ağacı", "Sedir", "Deri"], ["sonbahar"], 2011],
  ["Yves Saint Laurent", "Black Opium", "Siyah vanilya", "kadin", "gurme", ["Kahve", "Vanilya", "Yasemin"], ["kis"], 2014],
  ["Acqua di Parma", "Colonia", "Narenciye kolonyası", "unisex", "ferah", ["Limon", "Bergamot", "Lavanta"], ["yaz"], 1916],
  ["Elizabeth Arden", "Green Tea", "Yeşil çay", "kadin", "ferah", ["Limon", "Bergamot", "Misk"], ["ilkbahar", "yaz"], 1999],
  ["Valentino", "Born in Roma Intense", "Paris gecesi", "kadin", "gurme", ["Vanilya", "Lavanta", "Yasemin"], ["sonbahar", "kis"], 2026],
  ["Dior", "Homme Intense", "İris akşamı", "erkek", "ciceksi", ["İris", "Lavanta", "Vetiver"], ["sonbahar", "kis"], 2011],
  ["Prada", "Paradigme", "Bergamot sabahı", "erkek", "ferah", ["Bergamot", "Mandalina", "Amber"], ["ilkbahar", "yaz"], 2025],
  ["Parfums de Marly", "Layton", "Lavanta ve vanilya", "erkek", "oryantal", ["Lavanta", "Vanilya", "Pembe biber"], ["sonbahar", "kis"], 2016],
  ["Xerjoff", "Naxos", "Bal ve tütün", "unisex", "oryantal", ["Tütün", "Lavanta", "Tonka"], ["kis"], 2015],
  ["Lancôme", "La Vie Est Belle", "Hayat güzel", "kadin", "gurme", ["İris", "Vanilya", "Paçuli"], ["sonbahar", "kis"], 2012],
  ["Armani", "Acqua di Giò Profondo", "Derin deniz", "erkek", "ferah", ["Bergamot", "Mandalina", "Paçuli"], ["yaz"], 2020],
  ["Byredo", "Gypsy Water", "Çam ve kum", "unisex", "odunsu", ["Bergamot", "Limon", "Sandal ağacı"], ["ilkbahar", "yaz"], 2008],
  ["Mugler", "Alien", "Beyaz amber", "kadin", "oryantal", ["Yasemin", "Amber", "Misk"], ["sonbahar"], 2005],
];

const qualities = ["TOP", "DELUX", "FORTE", "EG", "TT", "Medium price", "High price"];
const gramList = [30, 50, 100, 250, 500, 1000];
const basePrice = { TOP: 1350, DELUX: 1050, FORTE: 900, EG: 760, TT: 640, "Medium price": 480, "High price": 1250 };

// Niş parfüm markaları; diğerleri designer sayılır. Gerçek veride ürün bazında admin panelinden işaretlenecek.
const nicheBrands = ["Creed", "Kayali", "Jo Malone", "Tom Ford", "Montale", "M. Francis Kurkdjian", "Le Labo", "Parfums de Marly", "Xerjoff", "Byredo"];

// Notaların katmanlara dağılımını zenginleştirmek için ek notalar
const extraTop = ["Bergamot", "Mandalina", "Limon", "Pembe biber"];
const extraBase = ["Misk", "Amber", "Sedir", "Vetiver"];
const perfumers = ["Olivier Polge", "Dominique Ropion", "Alberto Morillas", "Quentin Bisch", "Nathalie Lorson", "François Demachy"];
const origins = ["Fransa", "İsviçre", "Türkiye", "Almanya", "ABD"];
const profileText = {
  odunsu: "Sıcak ve kuru odunsu notalar, derin ve sakin bir iz bırakır.",
  ciceksi: "Yumuşak çiçek notaları, temiz ve zarif bir koku verir.",
  baharatli: "Canlı baharat notaları, enerjik ve belirgin bir açılış yapar.",
  ferah: "Narenciye ve deniz esintisi, hafif ve gün boyu ferah bir koku.",
  oryantal: "Amber ve reçine notaları, yoğun ve uzun süre kalıcı bir koku.",
  gurme: "Vanilya ve tatlı notalar, sıcak ve sarmalayıcı bir koku.",
};

// Basit, her seferinde aynı sonucu veren sayı üreteci (örnek veri her yüklemede aynı kalsın)
const seeded = (n) => {
  const x = Math.sin(n * 9301 + 49297) * 233280;
  return x - Math.floor(x);
};

function buildProducts() {
  const list = [];
  for (let i = 0; i < 50; i++) {
    const [brand, perfume, name, gender, profile, notes, seasons, year] = perfumes[i % perfumes.length];
    const quality = qualities[(i * 3 + (i >= perfumes.length ? 2 : 0)) % qualities.length];
    const supplier = suppliers[(i * 5) % suppliers.length];
    const category = i % 9 === 4 ? "kolonya" : i % 11 === 7 ? "oda-kokusu" : "parfum";
    const base = Math.round((basePrice[quality] + seeded(i) * 200) / 10) * 10;
    // Her esansın kendi gramaj listesi olabilir: bazılarında 1000 gr yok
    const grams = i % 4 === 3 ? gramList.slice(0, 5) : gramList;
    const prices = Object.fromEntries(grams.map((g) => [g, Math.round((base * (g / 30) ** 0.82) / 10) * 10]));
    const onSale = i % 7 === 2;
    const outlet = i % 13 === 5;
    const isNew = year >= 2025 || i % 10 === 9;
    const code = `ES-${String(1000 + i * 37).padStart(4, "0")}`;
    const addedAt = `2026-${String(12 - (i % 12)).padStart(2, "0")}-${String(1 + ((i * 7) % 27)).padStart(2, "0")}`;
    // Seçkiler: filtre panelindeki "Seçkiler" grubu ve sayfa ön filtreleri (preset) bunları kullanır
    const reviewCount = Math.round(seeded(i + 4) * 300);
    const collections = [
      year >= NEW_RELEASE_FROM_YEAR && "yeni-cikan",
      addedAt >= RECENTLY_ADDED_FROM && "son-eklenen",
      seeded(i + 1) > 0.55 && "begenilen",
      reviewCount > 180 && "cok-satan",
      nicheBrands.includes(brand) ? "nis" : "designer",
      onSale && "indirim",
      outlet && "outlet",
    ].filter(Boolean);

    const noteLabels = notes;
    const noteLayers = {
      top: [...new Set([noteLabels[0], extraTop[i % extraTop.length]])],
      heart: [noteLabels[1]],
      base: [...new Set([noteLabels[2], extraBase[i % extraBase.length]])],
    };
    const inStock = i % 8 !== 6;
    // Gramaj bazında stok: bazı esanslarda yalnızca büyük gramaj tükenmiş
    const stock = Object.fromEntries(grams.map((g) => [g, inStock && !(i % 5 === 1 && g >= 500)]));

    list.push({
      code,
      slug: slugify(`${name}-${code}`),
      name: i >= perfumes.length ? `${name} ${quality}` : name,
      equivalent: { brand, name: perfume },
      brandSlug: slugify(brand),
      category,
      gender,
      profile,
      notes: notes.map(slugify),
      // Esansın koku aileleri: notalarının aileleri + koku profilinin karşılığı (eski profil değeri de eski linkler için tutulur)
      families: [...new Set([PROFILE_FAMILY[profile], profile, ...notes.map((n) => familyOfNote[slugify(n)])].filter(Boolean))],
      seasons,
      quality,
      qualitySlug: slugify(quality),
      supplier,
      supplierSlug: slugify(supplier),
      prices,
      oldPrices: onSale ? Object.fromEntries(Object.entries(prices).map(([g, p]) => [g, Math.round((p * 1.18) / 10) * 10])) : null,
      inStock,
      stock,
      grams,
      noteLayers: Object.fromEntries(Object.entries(noteLayers).map(([k, v]) => [k, v.map((label) => ({ label, value: slugify(label) }))])),
      perfumer: perfumers[i % perfumers.length],
      origin: origins[(i * 3) % origins.length],
      timeOfDay: profile === "ferah" ? "Gündüz" : profile === "oryantal" || profile === "gurme" ? "Gece" : "Gündüz ve gece",
      description: `${brand} ${perfume} muadil esans ${quality} kalite esans. ${profileText[profile]}`,
      documents: [
        { type: "IFRA", title: "IFRA uygunluk sertifikası", size: 240 },
        { type: "MSDS", title: "Güvenlik bilgi formu (MSDS)", size: 410 },
        { type: "COA", title: "Analiz sertifikası (COA)", size: 180 },
        { type: "Alerjen", title: "Alerjen beyanı", size: 120 },
      ],
      // Karışım hesaplayıcı: yoğunluk (g/ml, 20 °C) ve IFRA Kategori 4 (parfüm) en yüksek kullanım oranı (%).
      // Örnek değerler; gerçek değerler esansın IFRA belgesinden ve teknik föyünden gelecek.
      density: Math.round((0.94 + seeded(i + 6) * 0.11) * 1000) / 1000,
      ifraMax: [8, 12, 15, 18, 20, 25, 30][Math.floor(seeded(i + 7) * 7)],
      // Aynı parfümün diğer muadillerini bulmak için
      perfumeKey: slugify(`${brand}-${perfume}`),
      rating: Math.round((3.9 + seeded(i + 3) * 1.05) * 10) / 10,
      reviews: reviewCount,
      collections,
      label: onSale ? "sale" : isNew ? "new" : outlet ? "outlet" : null,
      releaseYear: year,
      addedAt,
      featuredRank: Math.round(seeded(i + 5) * 1000),
      image: null,
    });
  }
  return list;
}

export const products = buildProducts();

// Parfüm markası seçenekleri: sabit marka listesi (data/brands.js)
export const brandOptions = perfumeBrands.map((label) => ({ value: slugify(label), label }));
