import Link from "next/link";
import { FileText } from "lucide-react";
import { formatRating, formatCount, formatGrams } from "@/lib/format";
import { ProductCard } from "../ProductCard";
import { Stars } from "@/components/review/Stars";
import { ReviewCard } from "@/components/review/ReviewCard";

// Ürün detayının alt bölümlerinin içerikleri (sunucu bileşenleri)

// --- 01 Notalar: nota görselleri yok; katmanlar ve nota sayfalarına linkler ---
const layers = [
  { key: "top", title: "Üst notalar", text: "İlk dakikalarda hissedilir" },
  { key: "heart", title: "Kalp notaları", text: "Kokunun karakteri" },
  { key: "base", title: "Alt notalar", text: "Saatlerce kalan iz" },
];

export function NotesContent({ noteLayers }) {
  return (
    <div className="grid grid-cols-1 border-t border-l border-line md:grid-cols-3">
      {layers.map((l) => (
        <div key={l.key} className="flex flex-col gap-4 border-r border-b border-line p-5">
          <div className="flex flex-col gap-1">
            <h3 className="text-h3">{l.title}</h3>
            <p className="text-small text-fg-secondary">{l.text}</p>
          </div>
          <ul className="flex flex-wrap gap-2">
            {noteLayers[l.key].map((n) => (
              <li key={n.value}>
                <Link href={`/nota/${n.value}`} className="flex h-11 items-center border border-line px-4 text-small transition-colors duration-150 ease-enter hover:bg-surface-subtle">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

// --- 02 Teknik bilgiler ---
export function SpecsContent({ product }) {
  const rows = [
    ["Esans kodu", <span key="c" className="data">{product.code}</span>],
    ["Esans firması", product.supplier],
    ["Kalite", product.quality],
    ["Kategori", product.category.label],
    ["Cinsiyet", product.gender],
    ["Koku profili", product.profile.label],
    ["Muadil parfüm", `${product.equivalent.brand} ${product.equivalent.name}`],
    ["Parfümör", product.perfumer],
    ["Menşei", product.origin],
    ["Mevsim", product.seasons.join(", ")],
    ["Kullanım zamanı", product.timeOfDay],
    ["Gramajlar", <span key="g" className="data">{product.variants.map((v) => formatGrams(v.grams)).join(" · ")}</span>],
  ];
  return (
    <dl className="grid grid-cols-1 border-t border-line">
      {rows.map(([label, value]) => (
        <div key={label} className="grid grid-cols-2 gap-4 border-b border-line-subtle py-3 md:grid-cols-3">
          <dt className="text-small text-fg-secondary">{label}</dt>
          <dd className="text-small md:col-span-2">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

// --- 03 Kullanım: kategoriye göre önerilen karışım oranı ---
const usage = {
  parfum: {
    text: "Esansı parfüm alkolüyle karıştırın. Karışımı serin ve karanlık bir yerde 2–4 hafta dinlendirin.",
    rows: [["Hafif (EDT)", 15, 50], ["Standart (EDP)", 20, 50], ["Yoğun (Extrait)", 25, 50]],
    unit: "Parfüm alkolü",
  },
  kolonya: {
    text: "Esansı kolonya alkolüyle karıştırın; birkaç gün dinlendirmeniz yeterlidir.",
    rows: [["Hafif", 3, 100], ["Standart", 5, 100]],
    unit: "Kolonya alkolü",
  },
  "oda-kokusu": {
    text: "Difüzör bazı, mum veya sprey için kullanılır. Oran, ortamın büyüklüğüne göre seçilir.",
    rows: [["Küçük oda", 10, 100], ["Standart", 15, 100], ["Geniş alan", 25, 100]],
    unit: "Baz",
  },
};

export function UsageContent({ category, slug }) {
  const u = usage[category.value];
  return (
    <div className="flex flex-col gap-6">
      <p className="max-w-prose text-body text-fg-secondary">{u.text}</p>
      <div className="overflow-x-auto">
        <table className="w-full min-w-96 border-t border-line text-left text-small">
          <thead>
            <tr className="border-b border-line text-fg-secondary">
              <th scope="col" className="py-3 pr-4 font-normal">Yoğunluk</th>
              <th scope="col" className="py-3 pr-4 font-normal">Oran</th>
              <th scope="col" className="py-3 pr-4 font-normal">Esans</th>
              <th scope="col" className="py-3 font-normal">{u.unit}</th>
            </tr>
          </thead>
          <tbody>
            {u.rows.map(([label, ratio, total]) => (
              <tr key={label} className="border-b border-line-subtle">
                <th scope="row" className="py-3 pr-4 font-normal">{label}</th>
                <td className="data py-3 pr-4">%{ratio}</td>
                <td className="data py-3 pr-4">{(total * ratio) / 100} gr</td>
                <td className="data py-3">{total - (total * ratio) / 100} ml</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-small text-fg-secondary">
        Örnekler <span className="data">{usage[category.value].rows[0][2]} ml</span> karışım içindir.{" "}
        <Link href="/rehber/karisim-oranlari" className="text-primary transition-colors duration-150 ease-enter hover:text-primary-hover">Karışım oranları rehberi</Link>
        {" · "}
        <Link href={`/karisim-hesaplayici?esans=${slug}`} className="text-primary transition-colors duration-150 ease-enter hover:text-primary-hover">Karışım hesaplayıcı</Link>
      </p>
    </div>
  );
}

// --- 04 Belgeler ---
export function DocumentsContent({ code, documents }) {
  return (
    <ul className="flex flex-col border-t border-line">
      {documents.map((d) => (
        <li key={d.type} className="flex items-center gap-4 border-b border-line-subtle py-3">
          <FileText size={20} strokeWidth={1.5} aria-hidden className="shrink-0 text-fg-secondary" />
          <div className="flex min-w-0 flex-1 flex-col">
            <span className="text-small">{d.title}</span>
            <span className="eyebrow">PDF · {d.size} KB</span>
          </div>
          <a
            href={`/belgeler/${code}-${d.type.toLocaleLowerCase("tr-TR")}.pdf`}
            download
            aria-label={`${d.title} indir`}
            className="flex min-h-11 items-center text-small text-primary transition-colors duration-150 ease-enter hover:text-primary-hover"
          >
            İndir
          </a>
        </li>
      ))}
    </ul>
  );
}

// --- 05 Yorumlar ---
export function ReviewsContent({ reviews }) {
  if (reviews.count === 0) {
    return (
      <div className="flex flex-col gap-2">
        <p className="text-body">Bu esans için henüz yorum yok.</p>
        <p className="text-small text-fg-secondary">Satın aldıktan sonra ilk yorumu siz yazabilirsiniz.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-6 border border-line p-5 md:flex-row md:items-center md:gap-12">
        <div className="flex flex-col gap-2">
          <span className="data text-price">{formatRating(reviews.average)}</span>
          <Stars value={reviews.average} />
          <span className="data text-small text-fg-secondary">{formatCount(reviews.count)} yorum</span>
        </div>
        <dl className="grid flex-1 grid-cols-3 gap-4 md:border-l md:border-line md:pl-12">
          {reviews.scores.map((s) => (
            <div key={s.label} className="flex flex-col gap-1">
              <dt className="text-small text-fg-secondary">{s.label}</dt>
              <dd className="data text-data">{formatRating(s.value)} <span className="text-small text-fg-muted">/ 5</span></dd>
            </div>
          ))}
        </dl>
      </div>

      <ul className="flex flex-col">
        {reviews.items.map((r) => <li key={r.id}><ReviewCard review={r} /></li>)}
      </ul>

      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-small text-fg-secondary">Yalnızca satın alan müşteriler yorum yazabilir.</p>
        <Link href="/yorumlar" className="flex min-h-11 items-center text-small text-primary transition-colors duration-150 ease-enter hover:text-primary-hover">
          Tüm yorumlar
        </Link>
      </div>
    </div>
  );
}


// --- 07 Benzer esanslar: masaüstü 4, tablet ve mobil 2 sütun ---
export function SimilarContent({ products }) {
  return (
    <div className="grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-4">
      {products.map((p) => <ProductCard key={p.code} product={p} />)}
    </div>
  );
}
