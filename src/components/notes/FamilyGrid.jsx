"use client";
import { useRef, useState } from "react";
import { useMediaQuery, WIDE_QUERY } from "@/hooks/useMediaQuery";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Pagination } from "@/components/filters/Pagination";
import { FamilyNotes } from "./FamilyNotes";

// Sayfa başına aile: geniş ekranda (≥ 1024 px) 3'lü üç satır = 9, daha dar ekranlarda 6
const PAGE_SIZE_WIDE = 9;
const PAGE_SIZE = 6;

// Koku aileleri: aile sayısı arttıkça bölüm aşağı uzamasın diye sayfalara bölünür.
export function FamilyGrid({ families }) {
  const wide = useMediaQuery(WIDE_QUERY);
  const size = wide ? PAGE_SIZE_WIDE : PAGE_SIZE;
  const [requestedPage, setPage] = useState(1);
  const ref = useRef(null);
  const pageCount = Math.max(1, Math.ceil(families.length / size));
  // Ekran genişliği değişip sayfa sayısı azalırsa son sayfada kalınır
  const page = Math.min(requestedPage, pageCount);
  const visible = families.slice((page - 1) * size, page * size);

  const goTo = (p) => {
    setPage(p);
    // Bölümün başı ekranın üstünde kaldıysa ona dönülür (anında, yumuşak kaydırma yok)
    if (ref.current && ref.current.getBoundingClientRect().top < 0) ref.current.scrollIntoView({ block: "start" });
  };

  return (
    <div ref={ref} className="scroll-mt-(--sticky-top)">
      <ul className="grid grid-cols-1 border-t border-l border-line md:grid-cols-2 lg:grid-cols-3">
        {visible.map((f) => (
          <li key={f.value} className="flex flex-col gap-3 border-r border-b border-line p-6">
            <div className="flex items-baseline justify-between gap-3">
              <h3 className="text-h3">
                <Link href={`/koku-ailesi/${f.value}`} className="transition-colors duration-150 ease-enter hover:text-primary">{f.label}</Link>
              </h3>
              <span className="data text-small text-fg-secondary">{f.notes.length} nota</span>
            </div>
            <p className="text-small text-fg-secondary">{f.text}</p>
            <div className="mt-auto pt-2">
              <FamilyNotes notes={f.notes} familyLabel={f.label} />
            </div>
            <Link href={`/koku-ailesi/${f.value}`} className="flex min-h-11 items-center gap-2 self-start text-small text-primary transition-colors duration-150 ease-enter hover:text-primary-hover">
              Aileyi incele <ArrowRight size={16} strokeWidth={1.5} aria-hidden />
            </Link>
          </li>
        ))}
      </ul>
      <Pagination page={page} pageCount={pageCount} hrefFor={() => "#koku-aileleri"} onPage={goTo} />
    </div>
  );
}
