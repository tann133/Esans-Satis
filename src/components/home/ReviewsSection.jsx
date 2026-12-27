import { Star, BadgeCheck } from "lucide-react";
import { formatRating, formatCount } from "@/lib/format";

function Stars({ value }) {
  return (
    <span className="flex gap-1" role="img" aria-label={`5 üzerinden ${value} puan`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i} size={14} strokeWidth={1.5} aria-hidden className={`text-fg ${i <= value ? "fill-fg" : "fill-transparent"}`} />
      ))}
    </span>
  );
}

export function ReviewsSection({ summary, reviews }) {
  return (
    <section className="border-t border-line">
      <div className="site-container section-y grid grid-cols-4 gap-x-4 gap-y-10 md:grid-cols-8 md:gap-x-6 lg:grid-cols-12">
        <div className="col-span-4 flex flex-col gap-4 md:col-span-8 lg:col-span-4">
          <p className="eyebrow">Yorumlar</p>
          <h2 className="text-h2">Müşterilerimiz ne diyor?</h2>
          <p className="flex items-baseline gap-3">
            <span className="data text-price">{formatRating(summary.rating)}</span>
            <span className="data text-small text-fg-secondary">{formatCount(summary.count)} yorum</span>
          </p>
          <p className="text-small text-fg-secondary">Yalnızca satın alan müşteriler yorum yazabilir.</p>
        </div>
        <ul className="col-span-4 grid grid-cols-1 gap-4 md:col-span-8 md:grid-cols-3 md:gap-6 lg:col-span-8">
          {reviews.map((r) => (
            <li key={r.name} className="flex flex-col gap-3 border border-line p-5">
              <Stars value={r.rating} />
              <p className="text-small">{r.text}</p>
              <p className="mt-auto text-small text-fg-secondary">
                {r.product}
              </p>
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line-subtle pt-3">
                <span className="text-small">{r.name}</span>
                <span className="eyebrow flex items-center gap-1 border border-line px-2">
                  <BadgeCheck size={12} strokeWidth={1.5} aria-hidden /> Doğrulanmış<span className="hidden md:inline"> alıcı</span>
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
