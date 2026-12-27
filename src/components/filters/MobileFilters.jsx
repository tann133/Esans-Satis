"use client";
import { useEffect, useState, useTransition } from "react";
import { Sheet } from "@/components/ui/Sheet";
import { Button } from "@/components/ui/Button";
import { emptyState } from "@/lib/catalog-params";
import { countResults } from "@/lib/catalog-actions";
import { formatCount } from "@/lib/format";
import { FilterPanel } from "./FilterPanel";

// Mobil ve tablet: filtreler çekmecede taslak olarak seçilir, "N sonucu göster" ile uygulanır
export function MobileFilters({ open, onOpenChange, state, preset, total, onApply, ...panelProps }) {
  const [draft, setDraft] = useState(state);
  const [count, setCount] = useState(total);
  const [counting, startCounting] = useTransition();

  // Çekmece her açıldığında taslak, uygulanmış filtrelerden başlar
  const handleOpenChange = (next) => {
    if (next) { setDraft(state); setCount(total); }
    onOpenChange(next);
  };

  useEffect(() => {
    if (!open || draft === state) return;
    let cancelled = false;
    startCounting(async () => {
      const n = await countResults(draft, preset);
      if (!cancelled) setCount(n);
    });
    return () => { cancelled = true; };
  }, [open, draft, state, preset]);

  return (
    <Sheet
      open={open}
      onOpenChange={handleOpenChange}
      side="left"
      title="Filtrele"
      width="w-5/6 max-w-sm"
      footer={
        <div className="flex gap-3">
          <Button variant="secondary" className="shrink-0 px-4" onClick={() => setDraft(emptyState(draft))}>Temizle</Button>
          <Button className="min-w-0 flex-1 whitespace-nowrap px-4" onClick={() => { onApply(draft); onOpenChange(false); }} aria-live="polite">
            <span className={`data transition-opacity duration-150 ease-enter ${counting ? "opacity-50" : ""}`}>{formatCount(count)}</span>&nbsp;sonucu göster
          </Button>
        </div>
      }
    >
      <div className="px-5 pb-6">
        <FilterPanel state={draft} onChange={setDraft} {...panelProps} />
      </div>
    </Sheet>
  );
}
