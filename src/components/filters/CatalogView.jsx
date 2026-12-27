"use client";
import { useEffect, useRef, useState, useTransition } from "react";
import { ProductCard } from "@/components/product/ProductCard";
import { ProductRow } from "@/components/product/ProductRow";
import { useStoredValue } from "@/hooks/useStoredValue";
import { hrefFor, parseParams } from "@/lib/catalog-params";
import { fetchCatalog } from "@/lib/catalog-actions";
import { FilterPanel } from "./FilterPanel";
import { MobileFilters } from "./MobileFilters";
import { Toolbar } from "./Toolbar";
import { Pagination } from "./Pagination";
import { EmptyResults } from "./EmptyResults";

// Katalog: ilk sonuçlar sayfayla birlikte sunucudan gelir. Sonraki değişikliklerde sayfa yeniden
// kurulmaz; sonuçlar sunucudan alınır ve adres güncellenir. Böylece kaydırma konumu ve açık filtre
// grupları korunur. Yeni sonuçlar gelene kadar eskiler soluklaşır (motion.md §4).
export function CatalogView({ pathname, groups, preset, sortOptions, priceGrams, ...initial }) {
  const [{ state, result }, setData] = useState(initial);
  const [isPending, startTransition] = useTransition();
  const resultsRef = useRef(null);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [storedView, setView] = useStoredValue("catalog-view", "grid");
  const view = storedView === "list" ? "list" : "grid";

  const load = (next, { push = true, scroll = false } = {}) => {
    startTransition(async () => {
      const data = await fetchCatalog(next, preset);
      startTransition(() => setData({ state: next, ...data }));
      if (push) window.history.pushState(null, "", hrefFor(pathname, next));
      // Numaralı sayfaya geçişte sonuçların başına dönülür (anında, yumuşak kaydırma yok)
      if (scroll && resultsRef.current && resultsRef.current.getBoundingClientRect().top < 0) {
        resultsRef.current.scrollIntoView({ block: "start" });
      }
    });
  };
  const navigate = (next, options) => load(next, options);

  // Geri ve ileri tuşları: adresteki filtrelerle sonuçlar yeniden alınır
  useEffect(() => {
    const onPop = () => {
      if (window.location.pathname !== pathname) return;
      const params = Object.fromEntries(new URLSearchParams(window.location.search));
      load(parseParams(params, { defaultSort: state.varsayilanSira }), { push: false });
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  });

  const panelProps = { groups, counts: result.counts, priceBounds: result.priceBounds, priceGrams };

  return (
    <div className="grid grid-cols-1 gap-12 lg:grid-cols-[17.5rem_1fr]">
      {/* Masaüstü filtre paneli: 280 px, sabit. Ekrandan uzunsa kendi içinde kayar. */}
      <aside aria-label="Filtreler" className="hidden lg:block">
        <div className="sticky top-(--sticky-top) z-10 max-h-[calc(100dvh-var(--sticky-top)-24px)] overflow-y-auto overscroll-contain pr-2">
          <FilterPanel state={state} onChange={navigate} {...panelProps} />
        </div>
      </aside>

      <MobileFilters
        open={filtersOpen}
        onOpenChange={setFiltersOpen}
        state={state}
        preset={preset}
        total={result.total}
        onApply={(next) => navigate(next)}
        {...panelProps}
      />

      <div ref={resultsRef} className="flex min-w-0 scroll-mt-(--sticky-top) flex-col gap-6">
        <Toolbar
          state={state}
          total={result.total}
          groups={groups}
          sortOptions={sortOptions}
          priceGrams={priceGrams}
          view={view}
          onViewChange={setView}
          onChange={navigate}
          onOpenFilters={() => setFiltersOpen(true)}
        />

        <div aria-busy={isPending} className={`transition-opacity duration-150 ease-enter ${isPending ? "opacity-50" : ""}`}>
          {result.total === 0 ? (
            <EmptyResults onClear={navigate} state={state} />
          ) : (
            <>
              {view === "grid" ? (
                <div className="grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-3 xl:grid-cols-4">
                  {result.items.map((p) => <ProductCard key={p.code} product={p} />)}
                </div>
              ) : (
                <div className="border-t border-line">
                  {result.items.map((p) => <ProductRow key={p.code} product={p} />)}
                </div>
              )}
              <Pagination
                page={result.page}
                pageCount={result.pageCount}
                hrefFor={(p) => hrefFor(pathname, { ...state, sayfa: p })}
                onPage={(p) => navigate({ ...state, sayfa: p }, { scroll: true })}
              />
            </>
          )}
        </div>
      </div>
    </div>
  );
}
