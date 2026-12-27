"use client";
import { useEffect, useRef, useState } from "react";
import { Search, X } from "lucide-react";

const DELAY = 350;

// Katalog içi arama (mobil ve tablet). Yazarken kısa bir beklemeyle sonuçlar güncellenir;
// Enter'a basınca hemen aranır. `value` dışarıdan değişirse (ör. "Temizle") kutu da güncellenir.
export function CatalogSearch({ value, onSearch, className = "" }) {
  const [text, setText] = useState(value);
  const [lastValue, setLastValue] = useState(value);
  const timer = useRef(null);

  if (value !== lastValue) {
    setLastValue(value);
    if (value !== text.trim()) setText(value);
  }

  useEffect(() => () => clearTimeout(timer.current), []);

  const schedule = (next) => {
    setText(next);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      if (next.trim() !== value) onSearch(next.trim());
    }, DELAY);
  };

  const submit = (e) => {
    e.preventDefault();
    clearTimeout(timer.current);
    if (text.trim() !== value) onSearch(text.trim());
    e.currentTarget.querySelector("input")?.blur();
  };

  return (
    <form role="search" onSubmit={submit} className={`flex h-12 items-center gap-3 border border-line-strong bg-surface pl-4 ${className}`}>
      <Search size={16} strokeWidth={1.5} className="shrink-0 text-fg-muted" aria-hidden />
      <label htmlFor="catalog-search" className="sr-only">Esanslarda ara</label>
      <input
        id="catalog-search"
        type="search"
        enterKeyHint="search"
        value={text}
        onChange={(e) => schedule(e.target.value)}
        placeholder="Esans, parfüm, nota veya kod ara"
        className="w-full min-w-0 bg-transparent text-body text-fg placeholder:text-fg-muted focus-visible:outline-none [&::-webkit-search-cancel-button]:hidden"
      />
      {text && (
        <button
          type="button"
          aria-label="Aramayı temizle"
          onClick={() => { clearTimeout(timer.current); setText(""); if (value) onSearch(""); }}
          className="flex size-11 shrink-0 items-center justify-center text-fg-secondary transition-colors duration-150 ease-enter hover:text-fg"
        >
          <X size={16} strokeWidth={1.5} />
        </button>
      )}
    </form>
  );
}
