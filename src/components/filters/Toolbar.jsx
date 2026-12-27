"use client";
import { X, LayoutGrid, List, SlidersHorizontal } from "lucide-react";
import { formatCount } from "@/lib/format";
import { toggleValue, withFilter, emptyState, activeFilterCount } from "@/lib/catalog-params";
import { CatalogSearch } from "./CatalogSearch";

// Seçili filtreler: kutusuz, sade metin; yanında küçük ✕ ile kaldırılır
const chip = "group flex min-h-9 items-center gap-1 text-small text-fg transition-colors duration-150 ease-enter hover:text-primary";
const viewButton = "flex size-11 items-center justify-center text-fg-secondary transition-colors duration-150 ease-enter hover:bg-surface-subtle aria-pressed:bg-primary-soft aria-pressed:text-primary";

function activeChips(state, groups, priceGrams) {
  const chips = [];
  if (state.ara) chips.push({ id: "ara", label: `Arama: ${state.ara}`, next: withFilter(state, { ara: "" }) });
  for (const g of groups) {
    for (const v of state[g.key]) {
      const label = g.options.find((o) => o.value === v)?.label ?? v;
      chips.push({ id: `${g.key}-${v}`, label, next: toggleValue(state, g.key, v) });
    }
  }
  const { min, max } = state.fiyat;
  if (min != null || max != null) {
    const text = min != null && max != null ? `${min}–${max} ₺` : min != null ? `${min} ₺ üzeri` : `${max} ₺ altı`;
    chips.push({ id: "fiyat", label: `${text} (${priceGrams} gr)`, next: withFilter(state, { fiyat: { min: null, max: null } }) });
  }
  if (state.stokta) chips.push({ id: "stokta", label: "Stokta olanlar", next: withFilter(state, { stokta: false }) });
  return chips;
}

// Araç satırı: sonuç sayısı · çipler · Temizle · Sırala · görünüm (layout.md §9)
export function Toolbar({ state, total, groups, sortOptions, priceGrams, view, onViewChange, onChange, onOpenFilters }) {
  const chips = activeChips(state, groups, priceGrams);
  const active = activeFilterCount(state);

  return (
    <div className="flex flex-col gap-4 border-b border-line pb-6">
      {/* Mobil ve tablette katalog içi arama; geniş ekranda header'daki arama kullanılır */}
      <CatalogSearch value={state.ara} onSearch={(ara) => onChange(withFilter(state, { ara }))} className="lg:hidden" />
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={onOpenFilters}
          className="flex h-11 items-center gap-2 border border-line-strong px-4 text-button text-fg transition-colors duration-150 ease-enter hover:bg-surface-subtle lg:hidden"
        >
          <SlidersHorizontal size={16} strokeWidth={1.5} aria-hidden />
          Filtrele
          {active > 0 && <span className="data text-label text-primary">{active}</span>}
        </button>

        {/* Mobil ve tablette sonuç sayısı alt satırda; Filtrele ve Sırala aynı satırda kalır */}
        <p className="data order-last w-full text-small text-fg-secondary lg:order-none lg:w-auto" aria-live="polite">{formatCount(total)} sonuç</p>

        <div className="ml-auto flex min-w-0 flex-1 items-center justify-end gap-2 lg:flex-none">
          <label htmlFor="catalog-sort" className="sr-only">Sırala</label>
          <select
            id="catalog-sort"
            value={state.sirala}
            onChange={(e) => onChange(withFilter(state, { sirala: e.target.value }))}
            // Odak halkası yalnızca klavyeyle gelindiğinde görünür; fareyle veya dokunarak açınca görünmez
            onPointerDown={(e) => { e.currentTarget.dataset.pointer = ""; }}
            onKeyDown={(e) => { delete e.currentTarget.dataset.pointer; }}
            onBlur={(e) => { delete e.currentTarget.dataset.pointer; }}
            className="h-11 w-full min-w-0 border border-line-strong bg-surface px-3 text-body text-fg sm:w-auto lg:text-small data-pointer:focus-visible:outline-none"
          >
            {sortOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
          <div role="group" aria-label="Görünüm" className="hidden border border-line sm:flex">
            <button type="button" aria-label="Izgara görünümü" aria-pressed={view === "grid"} onClick={() => onViewChange("grid")} className={viewButton}>
              <LayoutGrid size={16} strokeWidth={1.5} />
            </button>
            <button type="button" aria-label="Liste görünümü" aria-pressed={view === "list"} onClick={() => onViewChange("list")} className={viewButton}>
              <List size={16} strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </div>

      {chips.length > 0 && (
        <div className="flex flex-col items-start gap-1">
          <ul className="flex flex-wrap items-center gap-x-4 gap-y-1" aria-label="Seçili filtreler">
            {chips.map((c) => (
              <li key={c.id}>
                <button type="button" onClick={() => onChange(c.next)} aria-label={`${c.label} filtresini kaldır`} className={chip}>
                  {c.label} <X size={12} strokeWidth={1.5} aria-hidden className="text-fg-muted transition-colors duration-150 ease-enter group-hover:text-primary" />
                </button>
              </li>
            ))}
          </ul>
          {/* Temizle her zaman seçimlerin altında, solda */}
          <button type="button" onClick={() => onChange(emptyState(state))} className="flex min-h-9 items-center text-small text-primary transition-colors duration-150 ease-enter hover:text-primary-hover">
            Temizle
          </button>
        </div>
      )}
    </div>
  );
}
