"use client";
import { useId, useState } from "react";
import { Search } from "lucide-react";

const LIMIT = 6;

// Katalogdan esans seçimi: ad, muadil parfüm veya kod ile arama. Seçilince listeye eklenir.
export function EssencePicker({ essences, excluded, onPick }) {
  const id = useId();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);

  const q = query.trim().toLocaleLowerCase("tr-TR");
  const matches = (q
    ? essences.filter((e) => `${e.name} ${e.equivalent} ${e.code}`.toLocaleLowerCase("tr-TR").includes(q))
    : essences
  ).filter((e) => !excluded.includes(e.slug)).slice(0, LIMIT);

  const pick = (e) => {
    onPick(e);
    setQuery("");
    setOpen(false);
  };

  const onKeyDown = (e) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setOpen(true); setActive((a) => Math.min(a + 1, matches.length - 1)); }
    if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
    if (e.key === "Enter" && open && matches[active]) { e.preventDefault(); pick(matches[active]); }
    if (e.key === "Escape") setOpen(false);
  };

  return (
    <div className="relative flex flex-col gap-2">
      <label htmlFor={id} className="text-small font-medium">Esans ekle</label>
      <div className="flex h-12 items-center gap-3 border border-line-strong bg-surface px-4">
        <Search size={16} strokeWidth={1.5} className="shrink-0 text-fg-muted" aria-hidden />
        <input
          id={id}
          role="combobox"
          aria-expanded={open && matches.length > 0}
          aria-controls={`${id}-list`}
          aria-activedescendant={open && matches[active] ? `${id}-${matches[active].slug}` : undefined}
          autoComplete="off"
          value={query}
          placeholder="Esans adı, parfüm veya kod"
          onChange={(e) => { setQuery(e.target.value); setOpen(true); setActive(0); }}
          onFocus={() => setOpen(true)}
          onBlur={() => setTimeout(() => setOpen(false), 100)}
          onKeyDown={onKeyDown}
          className="w-full bg-transparent text-body text-fg placeholder:text-fg-muted focus-visible:outline-none"
        />
      </div>

      {open && matches.length > 0 && (
        <ul
          id={`${id}-list`}
          role="listbox"
          className="absolute inset-x-0 top-full z-50 mt-1 border border-line bg-surface-raised shadow-popover"
        >
          {matches.map((e, i) => (
            <li
              key={e.slug}
              id={`${id}-${e.slug}`}
              role="option"
              aria-selected={i === active}
              onMouseDown={(ev) => { ev.preventDefault(); pick(e); }}
              onMouseEnter={() => setActive(i)}
              className="flex cursor-pointer flex-col gap-1 px-4 py-3 aria-selected:bg-surface-subtle"
            >
              <span className="text-small font-medium">{e.name}</span>
              <span className="text-small text-fg-secondary">
                {e.equivalent} · <span className="data">{e.code}</span>
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
