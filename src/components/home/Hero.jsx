import { Button } from "@/components/ui/Button";
import Image from "next/image";

// İçerik admin panelinden gelir (duyuru barı gibi)
export function Hero({ hero }) {
  return (
    <section className="site-container pt-8 pb-16 md:pt-16 lg:py-24 grid grid-cols-4 items-center gap-x-4 gap-y-10 md:grid-cols-8 md:gap-x-6 lg:grid-cols-12">
      <div className="col-span-4 flex flex-col gap-6 md:col-span-8 lg:col-span-5">
        <p className="font-mono text-small tracking-wide text-fg-secondary">{hero.eyebrow}</p>
        <h1 className="text-h1">{hero.title}</h1>
        <p className="max-w-prose text-body-lg text-fg-secondary">{hero.text}</p>
        <div className="flex flex-col gap-3 pt-2 sm:flex-row">
          <Button href={hero.primary.href}>{hero.primary.label}</Button>
          {hero.secondary && <Button href={hero.secondary.href} variant="secondary">{hero.secondary.label}</Button>}
        </div>
      </div>
      {/* Yatay giriş görseli (3:2), geniş ekranda 7 sütun. Görsel her iki temada açık zeminde durur; üzerine filtre uygulanmaz */}
      <div className="col-span-4 md:col-span-8 lg:col-span-7">
        <div data-theme="light" className="relative aspect-3/2 w-full overflow-hidden bg-placeholder">
          {hero.image?.src ? (
            <Image src={hero.image.src} alt={hero.image.alt} fill priority sizes="(width >= 1280px) 720px, (width >= 1024px) 58vw, 100vw" className="object-cover" />
          ) : (
            <span className="eyebrow absolute inset-0 flex items-center justify-center text-fg-muted">Yatay görsel · 3:2</span>
          )}
        </div>
      </div>
    </section>
  );
}
