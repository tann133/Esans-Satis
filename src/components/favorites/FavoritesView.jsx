"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Heart, ShoppingBag, Check } from "lucide-react";
import { useFavorites } from "@/hooks/useFavorites";
import { useCart } from "@/hooks/useCart";
import { getFavoriteInsights } from "@/lib/favorites-actions";
import { formatCount, formatGrams } from "@/lib/format";
import { ProductCard } from "@/components/product/ProductCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/Button";

const sortOptions = [
  { value: "son", label: "Son eklenen" },
  { value: "fiyat-artan", label: "Fiyat: düşükten yükseğe" },
  { value: "fiyat-azalan", label: "Fiyat: yüksekten düşüğe" },
  { value: "puan", label: "En yüksek puan" },
];

const sorters = {
  son: (a, b) => b.addedAt - a.addedAt,
  "fiyat-artan": (a, b) => a.price - b.price,
  "fiyat-azalan": (a, b) => b.price - a.price,
  puan: (a, b) => (b.rating ?? 0) - (a.rating ?? 0),
};

function Grid({ products, columns = "lg:grid-cols-4" }) {
  return (
    <div className={`grid grid-cols-2 gap-4 md:gap-6 ${columns}`}>
      {products.map((p) => <ProductCard key={p.code} product={p} />)}
    </div>
  );
}

// Koku profili: favorilerdeki profillerin oranı, en sık notalar ve cinsiyet dağılımı.
// Oranlar çubukla değil sayıyla gösterilir; renk tek başına anlam taşımaz.
function ScentProfile({ profile }) {
  const lead = profile.profiles[0];
  return (
    <section className="border-t border-line bg-surface-subtle">
      <div className="site-container section-y grid grid-cols-4 gap-x-4 gap-y-10 md:grid-cols-8 md:gap-x-6 lg:grid-cols-12">
        <div className="col-span-4 flex flex-col gap-4 md:col-span-8 lg:col-span-4">
          <p className="eyebrow">Koku profiliniz</p>
          <h2 className="text-h2">Siz en çok {lead.label.toLocaleLowerCase("tr-TR")} kokuları seviyorsunuz</h2>
          <p className="text-body text-fg-secondary">
            Favorilerinizdeki <span className="data">{profile.total}</span> esansa göre hazırlandı. Favori ekledikçe profiliniz netleşir.
          </p>
          <Link href={`/esanslar/parfum?profil=${lead.value}`} className="flex min-h-11 items-center self-start text-small text-primary transition-colors duration-150 ease-enter hover:text-primary-hover">
            Bütün {lead.label.toLocaleLowerCase("tr-TR")} esanslar
          </Link>
        </div>

        <div className="col-span-4 grid grid-cols-1 gap-8 md:col-span-8 md:grid-cols-2 lg:col-span-8">
          <div className="flex flex-col gap-3">
            <h3 className="text-small font-medium">Koku aileleri</h3>
            <ul className="flex flex-col border-t border-line">
              {profile.profiles.map((p) => (
                <li key={p.value} className="flex items-center justify-between gap-4 border-b border-line py-3">
                  <Link href={`/esanslar/parfum?profil=${p.value}`} className="text-body transition-colors duration-150 ease-enter hover:text-primary">{p.label}</Link>
                  <span className="data text-small text-fg-secondary">%{p.percent} · {p.count} esans</span>
                </li>
              ))}
            </ul>
            <p className="text-small text-fg-secondary">
              {profile.genders.map((g) => `${g.label} ${g.count}`).join(" · ")}
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <h3 className="text-small font-medium">En sevdiğiniz notalar</h3>
            <ul className="flex flex-wrap gap-2">
              {profile.notes.map((n) => (
                <li key={n.value}>
                  <Link href={`/nota/${n.value}`} className="flex h-11 items-center gap-2 border border-line bg-surface px-4 text-small transition-colors duration-150 ease-enter hover:border-line-strong">
                    {n.label} <span className="data text-label text-fg-secondary">{n.count}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="text-small text-fg-secondary">
              Bir notaya tıklayarak o notayı içeren bütün esansları görebilirsiniz.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function FavoritesView({ popular }) {
  const { ready, items, clear } = useFavorites();
  const { add } = useCart();
  const [sort, setSort] = useState("son");
  const [insights, setInsights] = useState(null);
  const [added, setAdded] = useState(0);

  const sorted = useMemo(() => [...items].sort(sorters[sort]), [items, sort]);
  const slugKey = items.map((i) => i.slug).join(",");

  // Favoriler değişince koku profili ve öneriler sunucudan yeniden alınır
  useEffect(() => {
    if (!slugKey) return;
    let cancelled = false;
    getFavoriteInsights(slugKey.split(",")).then((r) => { if (!cancelled) setInsights(r); });
    return () => { cancelled = true; };
  }, [slugKey]);

  const addAllToCart = () => {
    for (const p of items) {
      add({ code: p.code, slug: p.slug, equivalent: p.equivalent, quality: p.quality, grams: 30, price: p.price, image: p.image });
    }
    setAdded(items.length);
    setTimeout(() => setAdded(0), 2500);
  };

  // Sunucuda ve ilk yüklemede: sabit iskelet (favoriler tarayıcıda tutulur)
  if (!ready) {
    return (
      <div className="site-container pb-24" aria-hidden>
        <div className="grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-4">
          {Array.from({ length: 4 }, (_, i) => <div key={i} className="aspect-4/5 bg-skeleton" />)}
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <>
        <div className="site-container pb-16">
          <div className="flex flex-col items-start gap-4 border border-line p-8 md:flex-row md:items-center md:gap-8">
            <Heart size={32} strokeWidth={1} aria-hidden className="shrink-0 text-fg-secondary" />
            <div className="flex flex-1 flex-col gap-2">
              <h2 className="text-h3">Henüz favori esansınız yok</h2>
              <p className="max-w-prose text-body text-fg-secondary">
                Beğendiğiniz esansların üzerindeki kalbe dokunun; burada toplansınlar. Favorilerinize göre koku profilinizi çıkarıp size benzer esanslar önereceğiz.
              </p>
            </div>
            <Button href="/esanslar/parfum">Esansları keşfet</Button>
          </div>
        </div>
        {popular.length > 0 && (
          <section className="border-t border-line">
            <div className="site-container section-y">
              <SectionHeader eyebrow="Başlamak için" title="En çok beğenilen esanslar" link={{ label: "Tümünü gör", href: "/esanslar/parfum?secki=begenilen" }} />
              <Grid products={popular} />
            </div>
          </section>
        )}
      </>
    );
  }

  return (
    <>
      {/* Favoriler */}
      <div className="site-container flex flex-col gap-6 pb-16">
        <div className="flex flex-wrap items-center gap-3 border-b border-line pb-6">
          <p className="data text-small text-fg-secondary" aria-live="polite">{formatCount(items.length)} esans</p>
          <button type="button" onClick={clear} className="flex h-9 items-center px-2 text-small text-primary transition-colors duration-150 ease-enter hover:text-primary-hover">
            Listeyi temizle
          </button>
          <div className="ml-auto flex flex-wrap items-center gap-2">
            <label htmlFor="favorites-sort" className="sr-only">Sırala</label>
            <select
              id="favorites-sort"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="h-11 border border-line-strong bg-surface px-3 text-body text-fg lg:text-small"
            >
              {sortOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
            <button
              type="button"
              onClick={addAllToCart}
              className="inline-flex h-11 items-center gap-2 bg-primary px-4 text-button text-on-primary transition-colors duration-150 ease-enter hover:bg-primary-hover active:bg-primary-active"
            >
              {added > 0 ? <Check size={16} strokeWidth={1.5} aria-hidden /> : <ShoppingBag size={16} strokeWidth={1.5} aria-hidden />}
              {added > 0 ? `${added} esans sepete eklendi` : `Tümünü sepete ekle (${formatGrams(30)})`}
            </button>
          </div>
        </div>
        <p className="sr-only" aria-live="polite">{added > 0 ? `${added} esans sepetinize eklendi.` : ""}</p>

        <ul className="grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-4">
          {sorted.map((p) => (
            <li key={p.code}>
              <ProductCard product={p} />
            </li>
          ))}
        </ul>
      </div>

      {insights && (
        <>
          <ScentProfile profile={insights.profile} />

          {/* Çünkü X'i beğendiniz */}
          {insights.because.map((b) => (
            <section key={b.source.slug} className="border-t border-line">
              <div className="site-container section-y">
                <SectionHeader
                  eyebrow={`Çünkü ${b.source.name} esansını beğendiniz`}
                  title={`${b.source.equivalent.brand} ${b.source.equivalent.name} sevenlere`}
                  link={{ label: "Esansa git", href: `/esans/${b.source.slug}` }}
                />
                <Grid products={b.products} />
              </div>
            </section>
          ))}

          {/* Bütün favorilere benzeyenler */}
          {insights.similar.length > 0 && (
            <section className="border-t border-line">
              <div className="site-container section-y">
                <SectionHeader
                  eyebrow="Size özel"
                  title="Favorilerinize benzer esanslar"
                  text="Favorilerinizdeki koku profillerine ve notalara en çok benzeyen esanslar; birden çok favorinize benzeyenler önce gelir."
                />
                <Grid products={insights.similar} />
              </div>
            </section>
          )}
        </>
      )}
    </>
  );
}
