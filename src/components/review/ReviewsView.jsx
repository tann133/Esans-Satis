"use client";
import { useEffect, useRef, useState, useTransition } from "react";
import { formatCount } from "@/lib/format";
import { reviewHref, reviewSortOptions, parseReviewParams } from "@/lib/review-params";
import { fetchReviews } from "@/lib/review-actions";
import { Pagination } from "@/components/filters/Pagination";
import { ReviewCard } from "./ReviewCard";

// Tüm yorumlar: yalnızca yorum listesi, sıralama ve sayfalama. Katalogdaki gibi değişikliklerde sayfa
// yeniden kurulmaz; yorumlar sunucudan alınır, adres güncellenir, kaydırma konumu korunur.
export function ReviewsView({ pathname, ...initial }) {
  const [{ state, data }, setView] = useState(initial);
  const [isPending, startTransition] = useTransition();
  const listRef = useRef(null);

  const load = (next, { push = true, scroll = false } = {}) => {
    startTransition(async () => {
      const fresh = await fetchReviews(next);
      startTransition(() => setView({ state: next, data: fresh }));
      if (push) window.history.pushState(null, "", reviewHref(pathname, next));
      if (scroll && listRef.current && listRef.current.getBoundingClientRect().top < 0) {
        listRef.current.scrollIntoView({ block: "start" });
      }
    });
  };

  useEffect(() => {
    const onPop = () => {
      if (window.location.pathname !== pathname) return;
      load(parseReviewParams(Object.fromEntries(new URLSearchParams(window.location.search))), { push: false });
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  });

  return (
    <div>

      {/* Liste */}
      <div ref={listRef} className="flex min-w-0 scroll-mt-(--sticky-top) flex-col">
        <div className="flex flex-wrap items-center gap-3 border-b border-line pb-6">
          <p className="data text-small text-fg-secondary" aria-live="polite">{formatCount(data.total)} yorum</p>
          <label htmlFor="reviews-sort" className="sr-only">Sırala</label>
          <select
            id="reviews-sort"
            value={state.sirala}
            onChange={(e) => load({ ...state, sirala: e.target.value, sayfa: 1 })}
            className="ml-auto h-11 border border-line-strong bg-surface px-3 text-body text-fg lg:text-small"
          >
            {reviewSortOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        </div>

        <div aria-busy={isPending} className={`transition-opacity duration-150 ease-enter ${isPending ? "opacity-50" : ""}`}>
          {data.items.length === 0 ? (
            <p className="py-12 text-body text-fg-secondary">Henüz yorum yok.</p>
          ) : (
            <ul className="grid grid-cols-1 gap-4 pt-6 md:gap-6 lg:grid-cols-2">
              {data.items.map((r) => <li key={r.id} className="flex [&>article]:flex-1"><ReviewCard review={r} product={r.product} boxed /></li>)}
            </ul>
          )}
          <Pagination
            page={data.page}
            pageCount={data.pageCount}
            hrefFor={(p) => reviewHref(pathname, { ...state, sayfa: p })}
            onPage={(p) => load({ ...state, sayfa: p }, { scroll: true })}
          />
        </div>
      </div>
    </div>
  );
}
