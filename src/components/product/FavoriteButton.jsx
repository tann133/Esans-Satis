"use client";
import { Heart } from "lucide-react";
import { useFavorites } from "@/hooks/useFavorites";

// Kart üzerindeki favori düğmesi: seçili değilken çizgi kalp (fg-secondary), seçiliyken dolu kalp (primary)
export function FavoriteButton({ product }) {
  const { has, toggle } = useFavorites();
  const selected = has(product.code);
  const name = product.equivalent ? `${product.equivalent.brand} ${product.equivalent.name}` : product.name;

  return (
    <button
      type="button"
      aria-pressed={selected}
      aria-label={selected ? `${name}: favorilerden çıkar` : `${name}: favorilere ekle`}
      onClick={() => toggle(product)}
      className="absolute top-1 right-1 z-10 flex size-11 items-center justify-center text-fg-secondary transition-colors duration-150 ease-enter hover:text-primary aria-pressed:text-primary"
    >
      <Heart size={18} strokeWidth={1.5} className={`transition-colors duration-150 ease-enter ${selected ? "fill-primary" : "fill-transparent"}`} />
    </button>
  );
}
