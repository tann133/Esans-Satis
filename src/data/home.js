import { noteFamilies } from "./notes";
import { products as catalogProducts } from "./catalog";
import { articles, articleTypes, readingMinutes } from "./articles";
import { motto } from "./site";

// Ana sayfa için örnek veri. equivalent = muadil parfüm { brand, name }. Supabase bağlanınca bu dosya services/ altındaki sorgularla değişecek.

// Giriş bölümü — ileride admin panelinden yönetilecek (duyuru barı gibi)
export const hero = {
  eyebrow: motto,
  title: "Sevdiğiniz kokunun saf esansı, kendi şişenizde.",
  text: "Tüm dünya esansları; seyreltilmemiş, belgeleri açık. 25 gr'dan 1000 gr'a kadar.",
  primary: { label: "Esansları keşfet", href: "/esanslar/parfum" },
  secondary: { label: "Notaları keşfet", href: "/notalar" },
  // Yatay (3:2) giriş görseli; örn. "/images/hero.jpg" (public/images altında)
  image: { src: null, alt: "Esans şişeleri" },
};

export const categories = [
  { title: "Parfüm esansı", href: "/esanslar/parfum", count: 842, text: "Dilediğiniz parfümü saf esansı ile kendiniz yapın." },
  { title: "Kolonya esansı", href: "/esanslar/kolonya", count: 126, text: "Ferah, hafif ve günlük kullanıma uygun." },
  { title: "Oda kokusu esansı", href: "/esanslar/oda-kokusu", count: 94, text: "Difüzör, mum ve sprey için yoğun esanslar." },
];

const p = (code, name, equivalent, quality, gender, price, extra = {}) => ({
  code, slug: code.toLowerCase(), name, equivalent, quality, gender, price, image: null, ...extra,
});

export const newArrivals = [
  p("B4352", "Bitter Peach Muadili", { brand: "Tom Ford", name: "Bitter Peach" }, "DELUX", "Unisex", 1090, { label: "new" }),
  p("1312942", "Jumpman Man Elixir", { brand: "Dior", name: "Sauvage Elixir" }, "TOP", "Erkek", 1250, { label: "new" }),
  p("ES-1042", "Ultra Love", { brand: "Yves Saint Laurent", name: "Libre" }, "FORTE", "Kadın", 890, { label: "new" }),
  p("ES-9120", "Paris Gecesi", { brand: "Valentino", name: "Born in Roma Intense" }, "TOP", "Kadın", 1180, { label: "new" }),
  p("ES-9135", "Bergamot sabahı", { brand: "Prada", name: "Paradigme" }, "DELUX", "Erkek", 1110, { label: "new" }),
];


export const season = {
  eyebrow: "Mevsimin esansları",
  title: "Kış için sıcak ve yoğun kokular",
  text: "Amber, vanilya ve odunsu notalar soğuk havada daha uzun kalır.",
  products: [
    p("ES-2290", "Amber ve tütün", { brand: "Tom Ford", name: "Tobacco Vanille" }, "TOP", "Unisex", 1390),
    p("ES-8801", "Gece kehribarı", { brand: "M. Francis Kurkdjian", name: "Baccarat Rouge 540" }, "DELUX", "Unisex", 1680),
    p("ES-4410", "Siyah vanilya", { brand: "YSL", name: "Black Opium" }, "FORTE", "Kadın", 960),
    p("ES-7720", "Oud ve gül", { brand: "Montale", name: "Intense Cafe" }, "TOP", "Unisex", 1520),
    p("ES-5521", "Hayat güzel", { brand: "Lancôme", name: "La Vie Est Belle" }, "DELUX", "Kadın", 1020),
  ],
};

// Ana sayfadaki "Kokuya göre keşfet" kutuları: koku aileleri (esans sayısı katalogdan hesaplanır)
export const profiles = ["narenciye", "ciceksi", "odunsu", "baharatli", "gurme"].map((value) => ({
  title: noteFamilies.find((f) => f.value === value).label,
  href: `/koku-ailesi/${value}`,
  count: catalogProducts.filter((p) => p.families.includes(value)).length,
}));

// Son kutu: kalan koku ailelerine yönlendirir
export const moreFamilies = noteFamilies.length - profiles.length;

export const notes = [
  { title: "Bergamot", href: "/nota/bergamot" },
  { title: "Vanilya", href: "/nota/vanilya" },
  { title: "Sedir", href: "/nota/sedir" },
  { title: "Lavanta", href: "/nota/lavanta" },
  { title: "Misk", href: "/nota/misk" },
  { title: "Oud", href: "/nota/oud" },
  { title: "Yasemin", href: "/nota/yasemin" },
  { title: "Paçuli", href: "/nota/paculi" },
];

// Ana sayfadaki rehber bölümü: en yeni yazılar
export const guides = [...articles]
  .sort((a, b) => b.date.iso.localeCompare(a.date.iso))
  .map((a) => ({ type: articleTypes[a.type], title: a.title, date: a.date.label, minutes: readingMinutes(a), href: `/rehber/${a.slug}` }));

export const reviewSummary = { rating: 4.7, count: 1284 };

export const reviews = [
  { name: "Ayşe K.", rating: 5, product: "Gece kehribarı", grams: 50, date: "8 Aralık 2026", text: "Orijinaline gerçekten çok yakın. Kalıcılığı beklediğimden iyi çıktı, ikinci kez aldım." },
  { name: "Mehmet T.", rating: 5, product: "Odunsu akşam esansı", grams: 100, date: "2 Aralık 2026", text: "%20 oranla hazırladım, iki hafta demlendikten sonra çok güzel oturdu." },
  { name: "Zeynep A.", rating: 4, product: "Beyaz misk", grams: 30, date: "27 Kasım 2026", text: "Kargo hızlıydı, belgeler sitede açıkça duruyor. Yayılımı biraz daha az ama çok temiz bir koku." },
];


export const trust = [
  "%100 saf, seyreltilmemiş",
  "Hızlı kargolama",
  "Güvenli ödeme",
  "Açık belgeler: IFRA, MSDS, COA",
];
