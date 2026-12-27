import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { formatCount } from "@/lib/format";
import { SectionHeader, TextLink } from "@/components/ui/SectionHeader";

// Notaların görseli yok: koku profilleri döşeme, notalar metin çipleri
export function ScentFinder({ profiles, moreFamilies = 0, notes }) {
  return (
    <section className="border-t border-line">
      <div className="site-container section-y">
        <SectionHeader
          eyebrow="Kokuya göre keşfet"
          title="Parfümün adını bilmiyorsanız"
          text="Sevdiğiniz koku ailesinden veya notadan başlayın."
        />
        <div className="flex flex-col gap-8">
          <ul className="grid grid-cols-2 border-t border-l border-line md:grid-cols-3 lg:grid-cols-6">
            {profiles.map((p) => (
              <li key={p.href} className="border-r border-b border-line">
                <Link href={p.href} className="flex h-full flex-col gap-2 p-5 transition-colors duration-150 ease-enter hover:bg-surface-subtle">
                  <span className="text-h3">{p.title}</span>
                  <span className="data text-small text-fg-secondary">{formatCount(p.count)} esans</span>
                </Link>
              </li>
            ))}
            {/* Son kutu: diğer koku ailelerine yönlendirir */}
            {moreFamilies > 0 && (
              <li className="border-r border-b border-line">
                <Link
                  href="/notalar#koku-aileleri"
                  aria-label={`Diğer ${moreFamilies} koku ailesini keşfedin`}
                  className="flex h-full flex-col gap-2 p-5 text-primary transition-colors duration-150 ease-enter hover:bg-surface-subtle"
                >
                  <span className="text-h3" aria-hidden>…</span>
                  <span className="flex items-center gap-2 text-small">
                    <span className="data">+{moreFamilies}</span> aile daha <ArrowRight size={16} strokeWidth={1.5} aria-hidden />
                  </span>
                </Link>
              </li>
            )}
          </ul>
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:gap-6">
            <p className="eyebrow shrink-0">Popüler notalar</p>
            {/* Öne çıkan esanslar sekmeleriyle aynı görünüm: tek satır sade yazılar, altta ince çizgi; sığmazsa yana kaydırılır */}
            <ul className="flex min-w-0 gap-4 overflow-x-auto border-b border-line [scrollbar-width:none] md:gap-8 lg:flex-1">
              {notes.map((n) => (
                <li key={n.href} className="shrink-0">
                  <Link href={n.href} className="flex h-11 items-center whitespace-nowrap border-b border-transparent text-button text-fg-secondary transition-colors duration-150 ease-enter hover:border-primary hover:text-primary">
                    {n.title}
                  </Link>
                </li>
              ))}
            </ul>
            <TextLink href="/notalar" className="lg:ml-auto">Nota sözlüğü</TextLink>
          </div>
        </div>
      </div>
    </section>
  );
}
