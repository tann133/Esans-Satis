import Image from "next/image";
import { ProductLabel } from "../ProductLabel";

// Ürün görseli: tek görsel (4:5). Mobilde kenardan kenara, geniş ekranda 7 sütun.
// Görsel her iki temada açık zeminde durur; üzerine filtre uygulanmaz (colors.md §6).
export function ProductGallery({ product }) {
  return (
    <div data-theme="light" className="relative aspect-4/5 w-full overflow-hidden bg-placeholder">
      {product.image ? (
        <Image
          src={product.image}
          alt={product.name}
          fill
          priority
          sizes="(width >= 1280px) 720px, (width >= 1024px) 58vw, 100vw"
          className="object-cover"
        />
      ) : (
        <span className="data text-data absolute inset-0 flex items-center justify-center text-fg-muted">{product.code}</span>
      )}
      <ProductLabel type={product.label} />
    </div>
  );
}
