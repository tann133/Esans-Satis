import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { CatalogHeading } from "@/components/filters/CatalogHeading";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ArticleCard } from "@/components/articles/ArticleCard";
import { articles } from "@/data/articles";

export const metadata = {
  title: "Rehber · Esans Satış",
  description: "Parfüm dünyası, kokuların tarihi ve az bilinen gerçekler üzerine yazılar.",
};

const tools = [
  { title: "Nota sözlüğü", text: "Bergamottan vanilyaya, yüzlerce notanın kaynağı ve karakteri.", href: "/notalar" },
  { title: "Karışım hesaplayıcı", text: "Esans, alkol ve suyun kaç gram tartılacağını kütleye göre hesaplayın.", href: "/karisim-hesaplayici" },
  { title: "Esanslar", text: "Saf, seyreltilmemiş ve belgeleri açık esansları keşfedin.", href: "/esanslar/parfum" },
];

export default function GuidePage() {
  // En yeni yazı öne çıkar
  const [featured, ...rest] = [...articles].sort((a, b) => b.date.iso.localeCompare(a.date.iso));

  return (
    <>
      <div className="site-container">
        <Breadcrumb items={[{ label: "Ana sayfa", href: "/" }, { label: "Rehber" }]} />
        <CatalogHeading
          eyebrow="Rehber"
          title="Parfüm dünyasından yazılar"
          text="Kokuların tarihi, parfümün arkasındaki emek ve az bilinen gerçekler."
        />
      </div>

      <section className="border-t border-line">
        <div className="site-container section-y flex flex-col gap-16">
          <ArticleCard article={featured} large />
          {rest.length > 0 && (
            <div className="grid grid-cols-1 gap-x-6 gap-y-12 border-t border-line pt-16 md:grid-cols-2 lg:grid-cols-3">
              {rest.map((a) => <ArticleCard key={a.slug} article={a} />)}
            </div>
          )}
        </div>
      </section>

      <section className="border-t border-line bg-surface-subtle">
        <div className="site-container section-y">
          <SectionHeader eyebrow="Keşfetmeye devam edin" title="Okuduklarınızı deneyin" />
          <ul className="grid grid-cols-1 border-t border-l border-line md:grid-cols-3">
            {tools.map((t) => (
              <li key={t.href} className="border-r border-b border-line bg-surface">
                <Link href={t.href} className="flex h-full flex-col gap-3 p-6 transition-colors duration-150 ease-enter hover:bg-surface-subtle">
                  <h3 className="text-h3">{t.title}</h3>
                  <p className="text-small text-fg-secondary">{t.text}</p>
                  <span className="mt-auto flex items-center gap-2 pt-2 text-small text-primary">
                    Git <ArrowRight size={16} strokeWidth={1.5} aria-hidden />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
