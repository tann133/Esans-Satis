import Link from "next/link";

// 1 2 3 … 11 biçiminde sayfa listesi
function pageList(current, count) {
  const pages = new Set([1, count, current - 1, current, current + 1]);
  const sorted = [...pages].filter((p) => p >= 1 && p <= count).sort((a, b) => a - b);
  const out = [];
  sorted.forEach((p, i) => {
    if (i > 0 && p - sorted[i - 1] > 1) out.push("…");
    out.push(p);
  });
  return out;
}

const item = "data flex size-11 items-center justify-center text-small transition-colors duration-150 ease-enter hover:bg-surface-subtle";

// Numaralı sayfalama. `hrefFor(p)`: sayfanın adresi (yeni sekmede açmak için), `onPage(p)`: sayfa değişimi.
export function Pagination({ page, pageCount, hrefFor, onPage }) {
  if (pageCount <= 1) return null;

  const go = (e, p) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    onPage(p);
  };

  return (
    <nav aria-label="Sayfalar" className="flex justify-center pt-12">
      <ul className="flex flex-wrap items-center justify-center gap-1">
        {pageList(page, pageCount).map((p, i) =>
          p === "…" ? (
            <li key={`gap-${i}`} className="data flex size-11 items-center justify-center text-small text-fg-secondary" aria-hidden>…</li>
          ) : (
            <li key={p}>
              {p === page ? (
                <span aria-current="page" className="data flex size-11 items-center justify-center border border-primary bg-primary-soft text-small text-primary">
                  {p}
                </span>
              ) : (
                <Link href={hrefFor(p)} onClick={(e) => go(e, p)} className={item} aria-label={`Sayfa ${p}`}>
                  {p}
                </Link>
              )}
            </li>
          ),
        )}
        {page < pageCount && (
          <li>
            <Link href={hrefFor(page + 1)} onClick={(e) => go(e, page + 1)} className="flex h-11 items-center px-3 text-small text-primary transition-colors duration-150 ease-enter hover:text-primary-hover">
              Sonraki
            </Link>
          </li>
        )}
      </ul>
    </nav>
  );
}
