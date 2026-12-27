import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { emptyState } from "@/lib/catalog-params";

// Sonuç bulunamadı: başlık, tek cümle ve "Filtreleri temizle" (öneri gösterilmez)
export function EmptyResults({ state, onClear }) {
  return (
    <div className="flex flex-col items-center gap-4 py-12 text-center">
        <h2 className="text-h3">Bu filtrelere uygun esans bulunamadı</h2>
        <p className="max-w-prose text-body text-fg-secondary">
          Birkaç filtreyi kaldırmayı deneyin. Aradığınız parfümün muadili yoksa{" "}
          <Link href="/#esans-talebi" className="text-primary transition-colors duration-150 ease-enter hover:text-primary-hover">talep edebilirsiniz</Link>.
        </p>
      <Button variant="secondary" onClick={() => onClear(emptyState(state), { scroll: false })}>Filtreleri temizle</Button>
    </div>
  );
}
