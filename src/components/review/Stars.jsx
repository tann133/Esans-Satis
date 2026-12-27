import { Star } from "lucide-react";
import { formatRating } from "@/lib/format";

// Puan yıldızları: dolu ve boş yıldız aynı renk (fg); sarı yok (colors.md §4)
export function Stars({ value, size = 14 }) {
  return (
    <span className="flex gap-1" role="img" aria-label={`5 üzerinden ${formatRating(value)} puan`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i} size={size} strokeWidth={1.5} aria-hidden className={`text-fg ${i <= Math.round(value) ? "fill-fg" : "fill-transparent"}`} />
      ))}
    </span>
  );
}
