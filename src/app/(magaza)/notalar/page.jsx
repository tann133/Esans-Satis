import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Button } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { CatalogHeading } from "@/components/filters/CatalogHeading";
import { NotePyramid } from "@/components/notes/NotePyramid";
import { NoteDirectory } from "@/components/notes/NoteDirectory";
import { FamilyGrid } from "@/components/notes/FamilyGrid";
import { getNotes, noteFamilies, layers } from "@/lib/notes";

export const metadata = {
  title: "Nota sözlüğü · Esans Satış",
  description: "Parfüm notaları: bergamottan vanilyaya, her notanın kaynağı, karakteri, piramitteki yeri ve onu içeren esanslar.",
};

export default async function NotesPage() {
  const notes = await getNotes();
  const byFamily = noteFamilies
    .map((f) => ({ ...f, notes: notes.filter((n) => n.family.value === f.value) }))
    .filter((f) => f.notes.length > 0);

  return (
    <>
      <div className="site-container">
        <Breadcrumb items={[{ label: "Ana sayfa", href: "/" }, { label: "Nota sözlüğü" }]} />
        <CatalogHeading
          eyebrow="Nota sözlüğü"
          title="Parfüm notaları"
          text="Bir parfümü oluşturan kokuları tanıyın: nereden geldiklerini, nasıl koktuklarını ve hangi esanslarda bulunduklarını."
        />
      </div>

      {/* Koku piramidi */}
      <section id="koku-piramidi" className="border-t border-line">
        <div className="site-container section-y grid grid-cols-4 gap-x-4 gap-y-10 md:grid-cols-8 md:gap-x-6 lg:grid-cols-12">
          <div className="col-span-4 flex flex-col gap-4 md:col-span-8 lg:col-span-4">
            <p className="eyebrow">Temel bilgi</p>
            <h2 className="text-h2">Koku piramidi</h2>
            <p className="max-w-prose text-body text-fg-secondary">
              Bir parfüm tende zamanla değişir. Notalar uçuculuklarına göre üç katmanda incelenir: önce hafif üst notalar
              hissedilir, ardından kokunun karakterini taşıyan kalp notaları gelir, en sonunda saatlerce kalan alt notalar kalır.
            </p>
          </div>
          <div className="col-span-4 md:col-span-8 lg:col-span-8">
            <NotePyramid />
          </div>
        </div>
      </section>

      {/* Koku aileleri */}
      <section id="koku-aileleri" className="border-t border-line">
        <div className="site-container section-y">
          <SectionHeader eyebrow="Koku aileleri" title="Notalar ailelerine göre" text="Benzer karakterdeki notalar aynı ailede toplanır. Sevdiğiniz bir aileden başlayarak yeni notalar keşfedin." />
          <FamilyGrid families={byFamily} />
        </div>
      </section>

      {/* Bütün notalar */}
      <section id="butun-notalar" className="border-t border-line">
        <div className="site-container section-y">
          <SectionHeader eyebrow="Sözlük" title="Bütün notalar" />
          <NoteDirectory notes={notes} layers={layers} />
        </div>
      </section>

      {/* Yönlendirme */}
      <section className="border-t border-line bg-surface-subtle">
        <div className="site-container flex flex-col gap-6 py-16 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-2">
            <h2 className="text-h2">Sevdiğiniz notalarla kendi parfümünüzü yapın</h2>
            <p className="max-w-prose text-body text-fg-secondary">Notaya göre esans seçin, karışım hesaplayıcıyla oranları kolayca bulun.</p>
          </div>
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
            <Button href="/esanslar/parfum">Esansları keşfet</Button>
            <Button href="/karisim-hesaplayici" variant="secondary">Karışım hesaplayıcı</Button>
          </div>
        </div>
      </section>
    </>
  );
}
