import { queryCatalog, filterGroupsForClient } from "@/lib/catalog";
import { parseParams } from "@/lib/catalog-params";
import { sortOptions, priceGramsFor } from "@/data/catalog";
import { CatalogView } from "./CatalogView";

// Sunucu tarafı: adresteki filtreleri okur, sonuçları hazırlar. Esanslar, kategori, indirim, outlet,
// nota ve marka sayfaları bu bileşeni farklı `preset` ve `hiddenGroups` ile kullanır.
// `groupOptions`: { grup: [izinli değerler] } — bir gruptaki seçenekleri daraltır
export async function Catalog({ searchParams, pathname, preset = {}, hiddenGroups = [], groupOptions = {}, defaultSort }) {
  const state = parseParams(await searchParams, { defaultSort });
  const result = await queryCatalog(state, preset);
  const groups = filterGroupsForClient
    .filter((g) => !hiddenGroups.includes(g.key))
    .map((g) => (groupOptions[g.key] ? { ...g, options: g.options.filter((o) => groupOptions[g.key].includes(o.value)) } : g));

  return (
    <CatalogView
      pathname={pathname}
      state={state}
      result={result}
      groups={groups}
      preset={preset}
      sortOptions={sortOptions}
      priceGrams={priceGramsFor(preset)}
    />
  );
}

// Yükleniyor: sabit skeleton bloklar, animasyon yok (motion.md §4)
export function CatalogSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-12 lg:grid-cols-[17.5rem_1fr]" aria-hidden>
      <div className="hidden flex-col gap-3 lg:flex">
        {Array.from({ length: 6 }, (_, i) => <div key={i} className="h-12 bg-skeleton" />)}
      </div>
      <div className="flex flex-col gap-6">
        <div className="h-11 border-b border-line pb-6"><div className="h-11 w-40 bg-skeleton" /></div>
        <div className="grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 6 }, (_, i) => (
            <div key={i} className="flex flex-col gap-3">
              <div className="aspect-4/5 bg-skeleton" />
              <div className="h-4 w-1/2 bg-skeleton" />
              <div className="h-4 w-3/4 bg-skeleton" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
