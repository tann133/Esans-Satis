import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Catalog, CatalogSkeleton } from "@/components/filters/Catalog";
import { NotePyramid } from "@/components/notes/NotePyramid";
import { NoteCard } from "@/components/notes/NoteCard";
import { getNote, getNoteSlugs } from "@/lib/notes";
import { formatCount } from "@/lib/format";

export async function generateStaticParams() {
  return (await getNoteSlugs()).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const note = await getNote((await params).slug);
  if (!note) return {};
  return {
    title: `${note.name} notası ve ${note.name.toLocaleLowerCase("tr-TR")} içeren esanslar · Esans Satış`,
    description: note.summary,
  };
}

function NoteGrid({ notes }) {
  return (
    <ul className="grid grid-cols-1 border-t border-l border-line sm:grid-cols-2 lg:grid-cols-4">
      {notes.map((n) => <li key={n.slug}><NoteCard note={n} /></li>)}
    </ul>
  );
}

export default async function NotePage({ params, searchParams }) {
  const { slug } = await params;
  const note = await getNote(slug);
  if (!note) notFound();

  const facts = [
    ["Koku ailesi", <Link key="f" href={`/koku-ailesi/${note.family.value}`} className="text-primary underline decoration-1 underline-offset-4 hover:text-primary-hover">{note.family.label}</Link>],
    ["Piramitteki yeri", `${note.layerInfo.label} · ${note.layerInfo.duration}`],
    ["Kaynağı", note.source],
    ["Menşei", note.origin],
    ["Elde ediliş", note.method],
    ["Mevsim", note.seasons.join(", ")],
  ];

  return (
    <>
      <div className="site-container">
        <Breadcrumb items={[{ label: "Ana sayfa", href: "/" }, { label: "Nota sözlüğü", href: "/notalar" }, { label: note.name }]} />
      </div>

      {/* Tanıtım */}
      <section className="site-container grid grid-cols-4 gap-x-4 gap-y-10 pt-8 pb-16 md:grid-cols-8 md:gap-x-6 lg:grid-cols-12 lg:pb-24">
        <div className="col-span-4 flex flex-col gap-6 md:col-span-8 lg:col-span-7">
          <div className="flex flex-col gap-3">
            <p className="eyebrow">
              <Link href={`/koku-ailesi/${note.family.value}`} className="text-primary hover:text-primary-hover">{note.family.label}</Link> · {note.layerInfo.label}
            </p>
            <h1 className="text-h1">{note.name}</h1>
            <p className="max-w-prose text-body-lg text-fg-secondary">{note.summary}</p>
          </div>
          <div className="flex max-w-prose flex-col gap-4 text-article">
            {note.description.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
          </div>
        </div>

        <aside aria-label={`${note.name} hakkında`} className="col-span-4 md:col-span-8 lg:col-span-5">
          <div className="flex flex-col gap-6 border border-line p-6">
            <dl className="flex flex-col">
              {facts.map(([label, value]) => (
                <div key={label} className="grid grid-cols-5 gap-4 border-b border-line-subtle py-3 first:pt-0">
                  <dt className="col-span-2 text-small text-fg-secondary">{label}</dt>
                  <dd className="col-span-3 text-small">{value}</dd>
                </div>
              ))}
            </dl>
            <div className="flex flex-col gap-3">
              <p className="text-small font-medium">Karakteri</p>
              <ul className="flex flex-wrap gap-2">
                {note.character.map((c) => (
                  <li key={c} className="flex h-9 items-center border border-line px-3 text-small">{c}</li>
                ))}
              </ul>
            </div>
            <p className="data text-small text-fg-secondary">{formatCount(note.count)} esansta bulunuyor</p>
          </div>
        </aside>
      </section>

      {/* Piramitteki yeri */}
      <section className="border-t border-line">
        <div className="site-container section-y grid grid-cols-4 gap-x-4 gap-y-10 md:grid-cols-8 md:gap-x-6 lg:grid-cols-12">
          <div className="col-span-4 flex flex-col gap-4 md:col-span-8 lg:col-span-4">
            <p className="eyebrow">Koku piramidi</p>
            <h2 className="text-h2">{note.name} bir {note.layerInfo.label.toLocaleLowerCase("tr-TR")}</h2>
            <p className="max-w-prose text-body text-fg-secondary">{note.layerInfo.text}</p>
          </div>
          <div className="col-span-4 md:col-span-8 lg:col-span-8">
            <NotePyramid highlight={note.layerInfo.value} />
          </div>
        </div>
      </section>

      {/* Uyumlu notalar */}
      {note.pairs.length > 0 && (
        <section className="border-t border-line">
          <div className="site-container section-y">
            <SectionHeader eyebrow="Uyumlu notalar" title={`${note.name} ile iyi anlaşan notalar`} text="Parfümlerde sık birlikte kullanılan ve birbirini tamamlayan notalar." />
            <NoteGrid notes={note.pairs} />
          </div>
        </section>
      )}

      {/* Bu notayı içeren esanslar — katalogdaki filtrelerle */}
      <section className="border-t border-line">
        <div className="site-container section-y">
          <SectionHeader eyebrow="Esanslar" title={`${note.name} içeren esanslar`} />
          <Suspense fallback={<CatalogSkeleton />}>
            <Catalog searchParams={searchParams} pathname={`/nota/${note.slug}`} preset={{ nota: [note.slug] }} hiddenGroups={["nota"]} />
          </Suspense>
        </div>
      </section>

      {/* Aynı ailedeki notalar */}
      {note.sameFamily.length > 0 && (
        <section className="border-t border-line">
          <div className="site-container section-y">
            <SectionHeader eyebrow={note.family.label} title="Aynı ailedeki diğer notalar" link={{ label: "Nota sözlüğü", href: "/notalar" }} />
            <NoteGrid notes={note.sameFamily} />
          </div>
        </section>
      )}
    </>
  );
}
