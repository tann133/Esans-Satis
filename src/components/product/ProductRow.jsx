import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProductPrice } from "./ProductPrice";
import { EQUIVALENT_SUFFIX } from "./equivalentText";

// Liste görünümü: her ürün bir satır (layout.md §9). Liste görünümünde ürün adı görünür.
// Mobilde kalite, fiyat ve link adın altına iner.
export function ProductRow({ product }) {
  return (
    <article className="relative flex gap-4 border-b border-line py-4 transition-colors duration-150 ease-enter hover:bg-surface-subtle md:items-center md:gap-6">
      <div data-theme="light" className="flex aspect-4/5 w-20 shrink-0 items-center justify-center bg-placeholder">
        <span className="data text-label text-fg-muted">{product.code}</span>
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-2 md:flex-row md:items-center md:gap-6">
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <h3 className="text-body font-medium line-clamp-1" title={product.name}>
            <Link href={`/esans/${product.slug}`} className="after:absolute after:inset-0">{product.name}</Link>
          </h3>
          <p className="text-small line-clamp-1 text-fg-secondary">
            {product.equivalent.brand} {product.equivalent.name} <span className="text-label text-fg-muted">{EQUIVALENT_SUFFIX}</span>
          </p>
        </div>

        <p className="eyebrow md:w-40 md:shrink-0">{product.quality} · {product.gender}</p>

        <div className="md:w-48 md:shrink-0">
          {product.inStock === false
            ? <span className="text-small text-fg-secondary">Stokta yok</span>
            : <ProductPrice price={product.price} oldPrice={product.oldPrice} />}
        </div>

        <span className="hidden items-center gap-2 text-small text-primary md:flex" aria-hidden>
          İncele <ArrowRight size={16} strokeWidth={1.5} />
        </span>
      </div>
    </article>
  );
}
