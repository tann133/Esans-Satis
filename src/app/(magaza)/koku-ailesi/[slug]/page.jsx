import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Button } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Catalog, CatalogSkeleton } from "@/components/filters/Catalog";
import { NotePyramid } from "@/components/notes/NotePyramid";
import { NoteDirectory } from "@/components/notes/NoteDirectory";
import { getFamily, getFamilySlugs } from "@/lib/families";
import { layers } from "@/lib/notes";

export async function generateStaticParams() {
  return (await getFamilySlugs()).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const family = await getFamily((await params).slug);
  if (!family) return {};
  return {
    title: `${family.label} kokular: notalar ve esanslar · Esans Satış`,
    description: `${family.label} koku ailesi: ${family.text} Bu ailenin notaları ve esansları.`,
  };
}

export default async function FamilyPage({ params, searchParams }) {
  const { slug } = await params;
  const family = await getFamily(slug);
  if (!family) notFound();

  const facts = [
    ["Piramitte", family.dominantLayer.count > 0 ? `Çoğunlukla ${family.dominantLayer.plural.toLocaleLowerCase("tr-TR")}` : "—"],
    ["Mevsim", family.seasons.join(", ") || "—"],
    ["Hissettirdikleri", family.content?.mood ?? "—"],
  ];

  return (
    <>
      <div className="site-container">
        <Breadcrumb items={[{ label: "Ana sayfa", href: "/" }, { label: "Nota sözlüğü", href: "/notalar" }, { label: family.label }]} />
      </div>

      {/* Tanıtım */}
      <section className="site-container grid grid-cols-4 gap-x-4 gap-y-10 pt-8 pb-16 md:grid-cols-8 md:gap-x-6 lg:grid-cols-12 lg:pb-24">
        <div className="col-span-4 flex flex-col gap-6 md:col-span-8 lg:col-span-7">
          <div className="flex flex-col gap-3">
            <p className="eyebrow text-primary">Koku ailesi</p>
            <h1 className="text-h1">{family.label}</h1>
            <p className="max-w-prose text-body-lg text-fg-secondary">{family.text}</p>
          </div>
          {family.content && (
            <div className="flex max-w-prose flex-col gap-4 text-article">
              {family.content.intro.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
            </div>
          )}
        </div>

        <aside aria-label={`${family.label} hakkında`} className="col-span-4 md:col-span-8 lg:col-span-5">
          <div className="flex flex-col gap-6 border border-line p-6">
            <dl className="flex flex-col">
              {facts.map(([label, value]) => (
                <div key={label} className="grid grid-cols-5 gap-4 border-b border-line-subtle py-3 first:pt-0">
                  <dt className="col-span-2 text-small text-fg-secondary">{label}</dt>
                  <dd className="col-span-3 text-small">{value}</dd>
                </div>
              ))}
            </dl>
            {family.characters.length > 0 && (
              <div className="flex flex-col gap-3">
                <p className="text-small font-medium">Notalarının karakteri</p>
                <ul className="flex flex-wrap gap-2">
                  {family.characters.map((c) => (
                    <li key={c} className="flex h-9 items-center border border-line px-3 text-small">
                      {c.charAt(0).toLocaleUpperCase("tr-TR") + c.slice(1)}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <Button href={`/esanslar/parfum?profil=${family.value}`} className="w-full">
              {family.label} esanslara git
            </Button>
          </div>
        </aside>
      </section>


      {/* Piramitteki yeri */}
      <section className="border-t border-line">
        <div className="site-container section-y grid grid-cols-4 gap-x-4 gap-y-10 md:grid-cols-8 md:gap-x-6 lg:grid-cols-12">
          <div className="col-span-4 flex flex-col gap-4 md:col-span-8 lg:col-span-4">
            <p className="eyebrow">Koku piramidi</p>
            <h2 className="text-h2">{family.label} notalar piramidin neresinde?</h2>
            <p className="max-w-prose text-body text-fg-secondary">
              Bu ailenin notaları çoğunlukla {family.dominantLayer.plural.toLocaleLowerCase("tr-TR")} arasında yer alır: {family.dominantLayer.text.toLocaleLowerCase("tr-TR")}
            </p>
            <dl className="mt-2 flex flex-col border-t border-line">
              {family.layerCounts.map((l) => (
                <div key={l.key} className="flex items-baseline justify-between gap-4 border-b border-line-subtle py-3">
                  <dt className="text-small">{l.plural}</dt>
                  <dd className="data text-small text-fg-secondary">{l.count} nota</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="col-span-4 md:col-span-8 lg:col-span-8">
            <NotePyramid highlight={family.dominantLayer.key} />
          </div>
        </div>
      </section>

      {/* Ailenin bütün notaları */}
      <section className="border-t border-line">
        <div className="site-container section-y">
          <SectionHeader eyebrow="Notalar" title={`Bütün ${family.label.toLocaleLowerCase("tr-TR")} notalar`} link={{ label: "Nota sözlüğü", href: "/notalar" }} />
          <NoteDirectory notes={family.cards} layers={layers} />
        </div>
      </section>

      {/* Bu ailenin esansları */}
      <section className="border-t border-line">
        <div className="site-container section-y">
          <SectionHeader eyebrow="Esanslar" title={`${family.label} esanslar`} />
          <Suspense fallback={<CatalogSkeleton />}>
            <Catalog searchParams={searchParams} pathname={`/koku-ailesi/${family.value}`} preset={{ profil: [family.value] }} hiddenGroups={["profil"]} />
          </Suspense>
        </div>
      </section>

      {/* Uyumlu aileler */}
      {family.related.length > 0 && (
        <section className="border-t border-line bg-surface-subtle">
          <div className="site-container section-y">
            <SectionHeader eyebrow="Uyumlu aileler" title={`${family.label} ile iyi anlaşan aileler`} text="Bu ailenin notalarıyla sık birlikte kullanılan diğer koku aileleri." />
            <ul className="grid grid-cols-1 border-t border-l border-line sm:grid-cols-2 lg:grid-cols-4">
              {family.related.map((f) => (
                <li key={f.value} className="border-r border-b border-line bg-surface">
                  <Link href={`/koku-ailesi/${f.value}`} className="flex h-full flex-col gap-3 p-6 transition-colors duration-150 ease-enter hover:bg-surface-subtle">
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="text-h3">{f.label}</h3>
                      <span className="data text-small text-fg-secondary">{f.noteCount} nota</span>
                    </div>
                    <p className="text-small text-fg-secondary">{f.text}</p>
                    <span className="mt-auto flex items-center gap-2 pt-2 text-small text-primary">
                      Aileyi incele <ArrowRight size={16} strokeWidth={1.5} aria-hidden />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Diğer aileler */}
      <section className="border-t border-line">
        <div className="site-container flex flex-col gap-6 py-16">
          <h2 className="text-h3">Diğer koku aileleri</h2>
          <ul className="flex flex-wrap gap-x-3 gap-y-2 text-body">
            {family.others.map((f, i) => (
              <li key={f.value}>
                {i > 0 && <span aria-hidden className="pr-3 text-fg-secondary">·</span>}
                <Link href={`/koku-ailesi/${f.value}`} className="text-primary underline decoration-1 underline-offset-4 transition-colors duration-150 ease-enter hover:text-primary-hover">
                  {f.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
