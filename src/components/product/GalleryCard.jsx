import { ProductImage } from "./ProductImage";
import { ProductPrice } from "./ProductPrice";
import { EquivalentTitle } from "./EquivalentTitle";

// Galeri kartı: çizgisiz, geniş; kalite ve cinsiyet gösterilmez. Büyük kartta parfüm adı H3 görünüşünde
export function GalleryCard({ product, large = false }) {
  return (
    <article className="relative flex h-full flex-col gap-4">
      <ProductImage product={product} sizes={large ? "(width >= 1024px) 50vw, 100vw" : "(width >= 1024px) 25vw, 50vw"} />
      {/* Başlık bir veya iki satır olsa da fiyat her kartta aynı hizada (en altta) durur */}
      <div className="flex flex-1 flex-col gap-1">
        <EquivalentTitle product={product} size={large ? "large" : "default"} spacing="gap-1" />
        <div className="mt-auto pt-2">
          <ProductPrice price={product.price} oldPrice={product.oldPrice} />
        </div>
      </div>
    </article>
  );
}
