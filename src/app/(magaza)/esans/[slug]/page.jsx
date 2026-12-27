import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, Star } from "lucide-react";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { StickyIfFits } from "@/components/ui/StickyIfFits";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ProductGallery } from "@/components/product/detail/ProductGallery";
import { PurchasePanel } from "@/components/product/detail/PurchasePanel";
import { ShareActions } from "@/components/product/detail/ShareActions";
import { DetailSections } from "@/components/product/detail/DetailSections";
import {
  NotesContent, SpecsContent, UsageContent, DocumentsContent, ReviewsContent, SimilarContent,
} from "@/components/product/detail/DetailContent";
import { EQUIVALENT_SUFFIX, equivalentText } from "@/components/product/equivalentText";
import { getProduct, getProductSlugs, getSimilarProducts, getReviews } from "@/lib/catalog";
import { formatRating, formatCount } from "@/lib/format";
import { trust } from "@/data/home";

// Eski koku profili değerinin karşılık geldiği koku ailesi
const familyOfProfile = (profile) => ({ ferah: "narenciye", oryantal: "amber" })[profile] ?? profile;

export async function generateStaticParams() {
  return (await getProductSlugs()).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const product = await getProduct((await params).slug);
  if (!product) return {};
  return {
    title: `${product.name} · ${product.equivalent.brand} ${product.equivalent.name} muadili · Esans Satış`,
    description: product.description,
  };
}

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) notFound();

  const [similar, reviews] = await Promise.all([getSimilarProducts(slug), getReviews(slug)]);


  const sections = [
    { id: "notalar", title: "Notalar", content: <NotesContent noteLayers={product.noteLayers} /> },
    { id: "teknik-bilgiler", title: "Teknik bilgiler", content: <SpecsContent product={product} /> },
    { id: "kullanim", title: "Kullanım", content: <UsageContent category={product.category} slug={product.slug} /> },
    { id: "belgeler", title: "Belgeler", content: <DocumentsContent code={product.code} documents={product.documents} /> },
    { id: "yorumlar", title: "Yorumlar", content: <ReviewsContent reviews={reviews} /> },
  ];

  return (
    <>
      <div className="site-container">
        <Breadcrumb
          items={[
            { label: "Ana sayfa", href: "/" },
            { label: product.category.label, href: `/esanslar/${product.category.value}` },
            { label: product.name },
          ]}
        />
      </div>

      {/* Üst bölüm: görsel 7, karar alanı 5 sütun. Mobilde görsel kenardan kenara (layout.md §9) */}
      <div className="mx-auto grid max-w-site grid-cols-4 gap-y-10 pt-5 md:grid-cols-8 md:px-8 lg:grid-cols-12 lg:gap-x-6 lg:pt-8">
        <div className="col-span-4 md:col-span-8 lg:col-span-7">
          <ProductGallery product={product} />
        </div>

        <div className="col-span-4 px-5 md:col-span-8 md:px-0 lg:col-span-5">
          <StickyIfFits className="flex flex-col gap-8">
            <div className="flex flex-col gap-3">
              <p className="eyebrow">{product.category.label} · {product.quality} · {product.gender}</p>
              <h1 className="text-h1">{product.name}</h1>
              <p className="text-body-lg text-fg-secondary">
                {product.equivalent.brand} {product.equivalent.name}{" "}
                <span className="text-body text-fg-muted">{EQUIVALENT_SUFFIX}</span>
              </p>
              {product.reviews > 0 && (
                <a href="#yorumlar" className="flex min-h-11 items-center gap-2 self-start text-small">
                  <Star size={14} strokeWidth={1.5} aria-hidden className="fill-fg text-fg" />
                  <span className="data">{formatRating(product.rating)}</span>
                  <span className="data text-fg-secondary underline underline-offset-4">{formatCount(product.reviews)} yorum</span>
                </a>
              )}
            </div>

            <PurchasePanel product={product} />

            <ul className="flex flex-col gap-2 text-small text-fg-secondary">
              {trust.map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <Check size={14} strokeWidth={1.5} aria-hidden className="shrink-0 text-fg" /> {t}
                </li>
              ))}
            </ul>

            <dl className="grid grid-cols-3 gap-4 border-t border-line pt-4 text-small">
              <div className="flex flex-col gap-1">
                <dt className="text-fg-secondary">Koku profili</dt>
                <dd><Link href={`/koku-ailesi/${familyOfProfile(product.profile.value)}`} className="hover:text-primary">{product.profile.label}</Link></dd>
              </div>
              <div className="flex flex-col gap-1">
                <dt className="text-fg-secondary">Öne çıkan notalar</dt>
                <dd>{[product.noteLayers.top[0], product.noteLayers.heart[0], product.noteLayers.base[0]].map((n) => n.label).join(", ")}</dd>
              </div>
              <div className="flex flex-col gap-1">
                <dt className="text-fg-secondary">Mevsim</dt>
                <dd>{product.seasons.join(", ")}</dd>
              </div>
            </dl>

            <ShareActions title={equivalentText(product)} />
          </StickyIfFits>
        </div>
      </div>

      {/* Alt bölümler — sırası sabit */}
      <div className="site-container pt-16 lg:pt-24">
        <DetailSections sections={sections} />
      </div>

      {similar.length > 0 && (
        <section className="site-container section-y">
          <SectionHeader eyebrow="Keşfet" title="Benzer esanslar" link={{ label: "Tümünü gör", href: `/koku-ailesi/${familyOfProfile(product.profile.value)}` }} />
          <SimilarContent products={similar} />
        </section>
      )}

      {/* Mobil fiyat şeridinin altında son içerik kalmasın */}
      <div className="h-20 lg:hidden" aria-hidden />
    </>
  );
}
