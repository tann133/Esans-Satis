import Link from "next/link";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/Button";

export function GuidesSection({ guides }) {
  return (
    <section className="border-t border-line">
      <div className="site-container section-y">
        <SectionHeader eyebrow="Rehber" title="Kendi parfümünüzü hazırlayın" link={{ label: "Tüm yazılar", href: "/rehber" }} />
        <div className="grid grid-cols-1 gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {/* Ana sayfada yalnızca en yeni iki yazı ve hesaplayıcı */}
          {guides.slice(0, 2).map((g) => (
            <article key={g.href} className="relative flex flex-col gap-4">
              <div className="aspect-3/2 bg-placeholder" />
              <div className="flex flex-col gap-2">
                <p className="eyebrow">{g.type}</p>
                <h3 className="text-h3">
                  <Link href={g.href} className="transition-colors duration-150 ease-enter after:absolute after:inset-0 hover:text-primary">{g.title}</Link>
                </h3>
                <p className="text-small text-fg-muted">{g.date} · <span className="data">{g.minutes}</span> dk okuma</p>
              </div>
            </article>
          ))}

          {/* Karışım hesaplayıcı tanıtımı — gri zeminde fg-muted kullanılmaz */}
          <div className="flex flex-col justify-between gap-8 border border-line bg-surface-subtle p-6 md:col-span-2 lg:col-span-1">
            <div className="flex flex-col gap-3">
              <p className="eyebrow">Araç</p>
              <h3 className="text-h3">Karışım hesaplayıcı</h3>
              <p className="text-small text-fg-secondary">
                Kategoriyi, toplam miktarı ve oranı girin; gereken esans ve alkol miktarını hesaplayalım.
              </p>
              <dl className="mt-2 grid grid-cols-2 gap-y-2 border-t border-line pt-4 text-small">
                <dt className="text-fg-secondary">Toplam</dt><dd className="data text-right">50 ml</dd>
                <dt className="text-fg-secondary">Oran</dt><dd className="data text-right">%25</dd>
                <dt className="text-fg-secondary">Esans</dt><dd className="data text-right">10,62 gr</dd>
                <dt className="text-fg-secondary">Alkol</dt><dd className="data text-right">31 gr</dd>
              </dl>
            </div>
            <Button href="/karisim-hesaplayici" variant="secondary">Hesaplayıcıyı aç</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
