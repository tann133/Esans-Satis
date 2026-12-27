import { Star } from "lucide-react";
import { formatRating, formatCount } from "@/lib/format";
import { ProductImage } from "./ProductImage";
import { ProductPrice } from "./ProductPrice";
import { EquivalentTitle } from "./EquivalentTitle";

// Beş yıldız; puan kadarı dolu (ör. 4,3 → dört dolu, beşincinin %30'u dolu)
function StarMeter({ value, size = 11 }) {
  return (
    <span className="flex gap-px" aria-hidden>
      {[0, 1, 2, 3, 4].map((i) => {
        const fill = Math.min(1, Math.max(0, value - i));
        return (
          <span key={i} className="relative inline-flex" style={{ width: size, height: size }}>
            <Star size={size} strokeWidth={1.5} className="absolute inset-0" />
            {fill > 0 && (
              <span className="absolute inset-y-0 left-0 overflow-hidden" style={{ width: `${fill * 100}%` }}>
                <Star size={size} strokeWidth={1.5} className="fill-current" />
              </span>
            )}
          </span>
        );
      })}
    </span>
  );
}

// Görsel üstündeki firma etiketi: ad uzunsa yalnızca ilk kelimesi (ör. "CBR Fragrance" → "CBR")
const SUPPLIER_MAX = 10;
const firstWord = (name) => name.split(" ")[0];
const shortSupplier = (name) => (name.length > SUPPLIER_MAX ? firstWord(name) : name);

// Katalog kartı: çizgili, yoğun. Esans firması görselin sol altında, cinsiyet sağ altında;
// puan (beş yıldız) ve yorum sayısı kartın en altında, ortalı ve soluk.
export function ProductCard({ product }) {
  return (
    <article className="group relative flex h-full flex-col border border-line bg-surface transition-colors duration-150 ease-enter hover:border-line-strong">
      {/* Görselin sol altında esans firması, sağ altında cinsiyet; ikisi her zaman aynı satırda durur.
          Görsel kapsayıcısı her iki temada açık olduğundan bu etiketler açık tema renklerini kullanır. */}
      <ProductImage product={product}>
        <div className="absolute inset-x-2 bottom-2 flex items-end justify-between gap-2 md:inset-x-3 md:bottom-3">
          {product.supplier && (
            <span className="eyebrow min-w-0 truncate border border-line bg-surface px-2" title={product.supplier}>
              {/* Mobilde dar kartta yalnızca ilk kelime; geniş ekranda 10 karakterden uzunsa ilk kelime */}
              <span aria-hidden className="md:hidden">{firstWord(product.supplier)}</span>
              <span aria-hidden className="hidden md:inline">{shortSupplier(product.supplier)}</span>
              <span className="sr-only">{product.supplier}</span>
            </span>
          )}
          {product.gender && (
            <span className="eyebrow ml-auto shrink-0 border border-line bg-surface px-2">{product.gender}</span>
          )}
        </div>
      </ProductImage>
      <div className="flex flex-1 flex-col gap-2 p-4 md:p-5">
        <EquivalentTitle product={product} />
        <div className="mt-auto pt-2">
          <ProductPrice price={product.price} oldPrice={product.oldPrice} />
        </div>
        {product.rating != null && (
          <p
            className="data flex items-center justify-center gap-1 whitespace-nowrap pt-1 text-label text-fg-muted"
            aria-label={`5 üzerinden ${formatRating(product.rating)} puan, ${formatCount(product.reviews ?? 0)} yorum`}
          >
            <StarMeter value={product.rating} />
            <span aria-hidden className="pl-1">{formatCount(product.reviews ?? 0)} yorum</span>
          </p>
        )}
      </div>
    </article>
  );
}
