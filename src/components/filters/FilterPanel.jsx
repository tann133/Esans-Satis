"use client";
import { useState } from "react";
import { Accordion } from "@base-ui/react/accordion";
import { ChevronDown, Search } from "lucide-react";
import { formatCount, formatGrams } from "@/lib/format";
import { toggleValue, withFilter } from "@/lib/catalog-params";

const VISIBLE_OPTIONS = 6;
const LONG_LIST = 12;
const DEFAULT_OPEN = ["kategori", "cinsiyet", "profil", "fiyat"];

function Option({ label, count, checked, onChange }) {
  const disabled = count === 0 && !checked;
  return (
    <label className={`flex min-h-11 cursor-pointer items-center gap-3 px-2 hover:bg-surface-subtle has-checked:bg-primary-soft has-checked:text-primary lg:min-h-9 ${disabled ? "text-fg-muted" : "text-fg"}`}>
      <input type="checkbox" checked={checked} onChange={onChange} disabled={disabled} className="size-4 shrink-0 accent-primary" />
      <span className="flex-1 text-small">{label}</span>
      {count != null && <span className="data text-label text-fg-secondary">{formatCount(count)}</span>}
    </label>
  );
}

function OptionList({ group, state, counts, onChange }) {
  const [query, setQuery] = useState("");
  const [expanded, setExpanded] = useState(false);
  const selected = state[group.key];

  const q = query.trim().toLocaleLowerCase("tr-TR");
  const filtered = q ? group.options.filter((o) => o.label.toLocaleLowerCase("tr-TR").includes(q)) : group.options;
  // Seçili seçenekler her zaman görünür
  const visible = expanded || q ? filtered : filtered.filter((o, i) => i < VISIBLE_OPTIONS || selected.includes(o.value));

  return (
    <div className="flex flex-col gap-2">
      {group.searchable && (
        <div className="flex h-11 items-center gap-2 border border-line-strong px-3">
          <Search size={14} strokeWidth={1.5} className="shrink-0 text-fg-muted" aria-hidden />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`${group.title} içinde ara`}
            aria-label={`${group.title} içinde ara`}
            className="w-full bg-transparent text-body text-fg placeholder:text-fg-muted focus-visible:outline-none lg:text-small"
          />
        </div>
      )}
      {/* Mobilde seçenekler arasında ince çizgi; seçili satır açık mavi zeminle vurgulanır */}
      {/* Uzun listeler (ör. 370 marka) açıldığında grup aşağı uzamasın: kendi içinde kayan kutu */}
      <div className={`flex flex-col divide-y divide-line-subtle lg:divide-y-0 ${visible.length > LONG_LIST ? "max-h-80 overflow-y-auto overscroll-contain" : ""}`}>
        {visible.map((o) => (
          <Option
            key={o.value}
            label={o.label}
            count={counts?.[o.value]}
            checked={selected.includes(o.value)}
            onChange={() => onChange(toggleValue(state, group.key, o.value))}
          />
        ))}
        {visible.length === 0 && <p className="px-2 py-2 text-small text-fg-secondary">Sonuç yok.</p>}
      </div>
      {!q && filtered.length > VISIBLE_OPTIONS && (
        <button type="button" onClick={() => setExpanded((e) => !e)} className="flex min-h-11 items-center self-start px-2 text-small text-primary transition-colors duration-150 ease-enter hover:text-primary-hover lg:min-h-9">
          {expanded ? "Daha az göster" : `Tümünü göster (${filtered.length})`}
        </button>
      )}
    </div>
  );
}

function PriceRange({ state, bounds, onChange, grams }) {
  // Girilen değerler "Uygula"ya basılana kadar yerel tutulur
  const [min, setMin] = useState(state.fiyat.min ?? "");
  const [max, setMax] = useState(state.fiyat.max ?? "");
  const input = "h-11 w-full border border-line-strong bg-surface px-3 text-body text-fg placeholder:text-fg-muted lg:text-small";

  const apply = (e) => {
    e.preventDefault();
    const toNum = (v) => (v === "" ? null : Math.max(0, Number(v)));
    onChange(withFilter(state, { fiyat: { min: toNum(min), max: toNum(max) } }));
  };

  return (
    <form onSubmit={apply} className="flex flex-col gap-3">
      <p className="text-small text-fg-secondary"><span className="data">{formatGrams(grams)}</span> fiyatına göre</p>
      <div className="grid grid-cols-2 gap-2">
        <label className="flex flex-col gap-1">
          <span className="text-label text-fg-secondary">En az (₺)</span>
          <input type="number" inputMode="numeric" min={0} value={min} onChange={(e) => setMin(e.target.value)} placeholder={String(bounds.min)} className={`data ${input}`} />
        </label>
        <label className="flex flex-col gap-1">
          <span className="text-label text-fg-secondary">En çok (₺)</span>
          <input type="number" inputMode="numeric" min={0} value={max} onChange={(e) => setMax(e.target.value)} placeholder={String(bounds.max)} className={`data ${input}`} />
        </label>
      </div>
      <button type="submit" className="flex h-11 items-center justify-center border border-line-strong text-button text-fg transition-colors duration-150 ease-enter hover:bg-surface-subtle">
        Uygula
      </button>
    </form>
  );
}

function Group({ value, title, count, children }) {
  return (
    <Accordion.Item value={value} className="border-b border-line-strong">
      <Accordion.Header>
        <Accordion.Trigger className="group flex min-h-12 w-full items-center justify-between gap-3 text-left text-small font-medium text-fg">
          <span className="flex items-center gap-2">
            {title}
            {count > 0 && <span className="data text-label text-primary">{count}</span>}
          </span>
          <ChevronDown size={16} strokeWidth={1.5} aria-hidden className="text-fg-secondary transition-transform duration-250 ease-enter group-data-[panel-open]:rotate-180" />
        </Accordion.Trigger>
      </Accordion.Header>
      <Accordion.Panel className="h-(--accordion-panel-height) overflow-hidden transition-[height] duration-250 ease-enter data-[starting-style]:h-0 data-[ending-style]:h-0 data-[ending-style]:duration-175 data-[ending-style]:ease-exit">
        <div className="pb-4">{children}</div>
      </Accordion.Panel>
    </Accordion.Item>
  );
}

// Filtre paneli: masaüstünde solda, mobilde çekmecenin içinde aynı bileşen
export function FilterPanel({ groups, state, counts, priceBounds, priceGrams, onChange }) {
  return (
    <Accordion.Root multiple defaultValue={DEFAULT_OPEN}>
      {groups.map((g) => (
        <Group key={g.key} value={g.key} title={g.title} count={state[g.key].length}>
          <OptionList group={g} state={state} counts={counts[g.key]} onChange={onChange} />
        </Group>
      ))}
      <Group value="fiyat" title="Fiyat aralığı" count={state.fiyat.min != null || state.fiyat.max != null ? 1 : 0}>
        <PriceRange
          key={`${state.fiyat.min}-${state.fiyat.max}`}
          state={state}
          bounds={priceBounds}
          grams={priceGrams}
          onChange={onChange}
        />
      </Group>
      <div className="border-b border-line-strong py-2">
        <Option
          label="Yalnızca stokta olanlar"
          count={counts.stokta}
          checked={state.stokta}
          onChange={() => onChange(withFilter(state, { stokta: !state.stokta }))}
        />
      </div>
    </Accordion.Root>
  );
}
