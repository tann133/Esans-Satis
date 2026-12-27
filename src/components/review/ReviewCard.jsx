import Link from "next/link";
import { BadgeCheck } from "lucide-react";
import { EQUIVALENT_SUFFIX } from "@/components/product/equivalentText";
import { Stars } from "./Stars";

// Yorum kartı: üst satırda puan, ad, "Doğrulanmış alıcı" ve sağda tarih; ardından metin ve varsa firmanın cevabı.
// Mobilde "Doğrulanmış" etiketi sağ üst köşede, tarih bir alt satırda durur.
// `product` verilirse (tüm yorumlar sayfası) yorumun yazıldığı esans gösterilir:
// solda ürün adı, sağda esans firması ve kalitesi; altında muadil parfümün markası ve adı.
// `boxed`: yorum ayrı bir kutu içinde (tüm yorumlar sayfası); verilmezse alt çizgiyle ayrılır (ürün sayfası)
export function ReviewCard({ review, product, boxed = false }) {
  return (
    <article className={`flex flex-col gap-3 ${boxed ? "border border-line bg-surface p-5 md:p-6" : "border-b border-line-subtle py-5"}`}>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <Stars value={review.rating} />
        <span className="text-small">{review.name}</span>
        <span className="eyebrow ml-auto flex items-center gap-1 border border-line px-2 md:ml-0">
          <BadgeCheck size={12} strokeWidth={1.5} aria-hidden /> Doğrulanmış<span className="hidden md:inline"> alıcı</span>
        </span>
        <time dateTime={review.isoDate} className="basis-full text-small text-fg-muted md:ml-auto md:basis-auto">{review.date}</time>
      </div>

      {product && (
        <div className="flex flex-col gap-1 border border-line-subtle px-3 py-2 leading-tight">
          {/* Ürün bilgisi yorum metninden ayrı, ince çerçeveli bir alanda durur.
              Solda ürün adı (tek link), sağda esans firması ve kalitesi; altında muadil parfüm */}
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <Link href={`/esans/${product.slug}`} className="text-small font-medium transition-colors duration-150 ease-enter hover:text-primary">
              {product.name}
            </Link>
            <span className="eyebrow">
              {product.supplier && <span className="text-primary">{product.supplier}</span>}
              {product.supplier && product.quality && " · "}
              {product.quality}
            </span>
          </div>
          <p className="text-small">
            {product.equivalent.brand} {product.equivalent.name}{" "}
            <span className="text-label text-fg-muted">{EQUIVALENT_SUFFIX}</span>
          </p>
        </div>
      )}

      <p className={`max-w-prose text-body ${product ? "pt-1" : ""}`}>{review.text}</p>

      {review.reply && (
        <div className="flex flex-col gap-1 border-l border-line pl-4">
          <p className="text-small font-medium">Esans Satış</p>
          <p className="text-small text-fg-secondary">{review.reply}</p>
        </div>
      )}
    </article>
  );
}
