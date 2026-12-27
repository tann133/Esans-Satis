"use client";
import { useRef, useState } from "react";
import { useMediaQuery, WIDE_QUERY } from "@/hooks/useMediaQuery";
import { Pagination } from "@/components/filters/Pagination";
import { Search } from "lucide-react";
import { formatCount } from "@/lib/format";
import { NoteCard } from "./NoteCard";

const chip = "flex min-h-11 items-center gap-2 border border-line px-4 text-small text-fg transition-colors duration-150 ease-enter hover:bg-surface-subtle aria-pressed:border-primary aria-pressed:bg-primary-soft aria-pressed:text-primary";

// Sayfa başına nota: geniş ekranda 4'lü üç satır = 12, daha dar ekranlarda 6
const PAGE_SIZE_WIDE = 12;
const PAGE_SIZE = 6;

// Nota listesi: ada göre arama ve piramit katmanına göre filtre; nota sayısı arttıkça sayfalara bölünür
export function NoteDirectory({ notes, layers }) {
  const [query, setQuery] = useState("");
  const [layer, setLayer] = useState(null);
  const [requestedPage, setPage] = useState(1);
  const ref = useRef(null);
  const size = useMediaQuery(WIDE_QUERY) ? PAGE_SIZE_WIDE : PAGE_SIZE;

  // Arama veya filtre değişince ilk sayfaya dönülür
  const search = (v) => { setQuery(v); setPage(1); };
  const filter = (v) => { setLayer(v); setPage(1); };

  const q = query.trim().toLocaleLowerCase("tr-TR");
  const visible = notes.filter((n) =>
    (!q || `${n.name} ${n.summary}`.toLocaleLowerCase("tr-TR").includes(q))
    && (!layer || n.layer.value === layer));
  const pageCount = Math.max(1, Math.ceil(visible.length / size));
  const page = Math.min(requestedPage, pageCount);
  const pageItems = visible.slice((page - 1) * size, page * size);

  const goTo = (p) => {
    setPage(p);
    if (ref.current && ref.current.getBoundingClientRect().top < 0) ref.current.scrollIntoView({ block: "start" });
  };

  return (
    <div ref={ref} className="flex scroll-mt-(--sticky-top) flex-col gap-8">
      <div className="flex flex-col gap-4 border-b border-line pb-6">
        <div className="flex flex-col gap-3 md:flex-row md:items-center">
          <div className="flex h-12 items-center gap-3 border border-line-strong bg-surface px-4 md:w-80">
            <Search size={16} strokeWidth={1.5} className="shrink-0 text-fg-muted" aria-hidden />
            <label htmlFor="note-search" className="sr-only">Nota ara</label>
            <input
              id="note-search"
              type="search"
              value={query}
              onChange={(e) => search(e.target.value)}
              placeholder="Nota ara: bergamot, vanilya…"
              className="w-full bg-transparent text-body text-fg placeholder:text-fg-muted focus-visible:outline-none"
            />
          </div>
          <div role="group" aria-label="Piramitteki yeri" className="flex flex-wrap gap-2 md:ml-auto">
            <button type="button" aria-pressed={layer === null} onClick={() => filter(null)} className={chip}>Tümü</button>
            {Object.entries(layers).map(([value, l]) => (
              <button key={value} type="button" aria-pressed={layer === value} onClick={() => filter(layer === value ? null : value)} className={chip}>
                {l.plural}
              </button>
            ))}
          </div>
        </div>
      </div>

      <p className="data text-small text-fg-secondary" aria-live="polite">{formatCount(visible.length)} nota</p>

      {visible.length === 0 ? (
        <p className="py-12 text-body text-fg-secondary">Aramanıza uygun nota bulunamadı.</p>
      ) : (
        <div>
          <ul className="grid grid-cols-1 border-t border-l border-line sm:grid-cols-2 lg:grid-cols-4">
            {pageItems.map((n) => <li key={n.slug}><NoteCard note={n} /></li>)}
          </ul>
          <Pagination page={page} pageCount={pageCount} hrefFor={() => "#butun-notalar"} onPage={goTo} />
        </div>
      )}
    </div>
  );
}
