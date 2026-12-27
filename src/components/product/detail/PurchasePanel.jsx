"use client";
import { useEffect, useRef, useState } from "react";
import { Check, Loader2, Heart } from "lucide-react";
import { useCart } from "@/hooks/useCart";
import { useFavorites } from "@/hooks/useFavorites";
import { formatPrice, formatGrams, formatPricePerGram } from "@/lib/format";
import { NotifyForm } from "./NotifyForm";

const ADDED_MS = 1500;

function GramSelector({ variants, selected, onSelect }) {
  return (
    <fieldset className="flex flex-col gap-3">
      <legend className="mb-3 text-small font-medium">Gramaj</legend>
      <div className="grid grid-cols-3 gap-2">
        {variants.map((v) => (
          <button
            key={v.grams}
            type="button"
            aria-pressed={v.grams === selected}
            onClick={() => onSelect(v.grams)}
            className="flex h-16 flex-col items-center justify-center gap-1 border border-line text-fg transition-colors duration-150 ease-enter hover:bg-surface-subtle aria-pressed:border-primary aria-pressed:bg-primary-soft aria-pressed:text-primary"
          >
            <span className="data text-data">{formatGrams(v.grams)}</span>
            {v.inStock
              ? <span className="data text-label text-fg-secondary">{formatPrice(v.price)}</span>
              : <span className="text-label text-fg-secondary">Stokta yok</span>}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

// Sepete ekle: istek sürerken dönen gösterge, sonra 1,5 sn "✓ Eklendi"; buton genişliği değişmez (motion.md §4)
function AddToCartButton({ status, onClick, className = "" }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-disabled={status === "loading"}
      className={`relative inline-flex h-12 items-center justify-center bg-primary px-6 text-button text-on-primary transition-colors duration-150 ease-enter hover:bg-primary-hover active:bg-primary-active ${className}`}
    >
      <span className={`transition-opacity duration-150 ease-enter ${status === "idle" ? "opacity-100" : "opacity-0"}`}>Sepete ekle</span>
      <span aria-hidden className={`absolute inset-0 flex items-center justify-center gap-2 transition-opacity duration-150 ease-enter ${status === "added" ? "opacity-100" : "opacity-0"}`}>
        <Check size={16} strokeWidth={1.5} /> Eklendi
      </span>
      {status === "loading" && (
        <span aria-hidden className="absolute inset-0 flex items-center justify-center">
          <Loader2 size={18} strokeWidth={1.5} className="animate-spinner motion-reduce:hidden" />
          <span className="hidden motion-reduce:inline">Ekleniyor…</span>
        </span>
      )}
    </button>
  );
}

export function PurchasePanel({ product }) {
  const firstInStock = product.variants.find((v) => v.inStock) ?? product.variants[0];
  const [grams, setGrams] = useState(firstInStock.grams);
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState(null);
  const [announcement, setAnnouncement] = useState("");
  const timer = useRef(null);
  const { add } = useCart();
  const favorites = useFavorites();
  const favorite = favorites.has(product.code);

  const variant = product.variants.find((v) => v.grams === grams);
  useEffect(() => () => clearTimeout(timer.current), []);

  const addToCart = async () => {
    if (status === "loading") return;
    setStatus("loading");
    setError(null);
    try {
      // Supabase bağlanınca sunucuya istek atılacak; şimdilik kısa bir bekleme
      await new Promise((r) => setTimeout(r, 500));
      add({
        code: product.code,
        slug: product.slug,
        equivalent: product.equivalent,
        quality: product.quality,
        grams: variant.grams,
        price: variant.price,
        image: product.image,
      });
      setStatus("added");
      setAnnouncement("Ürün sepetinize eklendi.");
      timer.current = setTimeout(() => { setStatus("idle"); setAnnouncement(""); }, ADDED_MS);
    } catch {
      setStatus("idle");
      setError("Ürün sepete eklenemedi. Lütfen tekrar deneyin.");
    }
  };

  const price = (
    <div className="flex flex-col gap-1">
      <p className="flex flex-wrap items-baseline gap-x-3">
        <span className={`data text-price ${variant.oldPrice ? "text-danger" : "text-fg"}`}>{formatPrice(variant.price)}</span>
        {variant.oldPrice && (
          <span className="data text-data text-fg-muted line-through"><span className="sr-only">Eski fiyat: </span>{formatPrice(variant.oldPrice)}</span>
        )}
      </p>
      <p className="data text-small text-fg-secondary">
        {formatGrams(variant.grams)} · {formatPricePerGram(variant.price / variant.grams)}
      </p>
    </div>
  );

  return (
    <div className="flex flex-col gap-8">
      {price}
      <GramSelector variants={product.variants} selected={grams} onSelect={setGrams} />

      {variant.inStock ? (
        <div className="flex flex-col gap-2">
          <div className="flex gap-2">
            <AddToCartButton status={status} onClick={addToCart} className="flex-1" />
            <button
              type="button"
              aria-pressed={favorite}
              aria-label={favorite ? "Favorilerden çıkar" : "Favorilere ekle"}
              onClick={() => favorites.toggle(product)}
              className="flex size-12 shrink-0 items-center justify-center border border-line-strong text-fg-secondary transition-colors duration-150 ease-enter hover:bg-surface-subtle aria-pressed:text-primary"
            >
              <Heart size={20} strokeWidth={1.5} className={`transition-colors duration-150 ease-enter ${favorite ? "fill-primary" : "fill-transparent"}`} />
            </button>
          </div>
          {error && <p className="text-small text-danger" role="alert">{error}</p>}
        </div>
      ) : (
        <NotifyForm key={grams} grams={variant.grams} />
      )}

      <p className="sr-only" aria-live="polite">{announcement}</p>

      {/* Mobil fiyat şeridi: her zaman görünür, kaydırmadan etkilenmez (layout.md §7) */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-surface lg:hidden">
        <div className="site-container flex items-center gap-4 pt-3 pb-[max(12px,env(safe-area-inset-bottom))]">
          <div className="flex min-w-0 flex-1 flex-col">
            <span className={`data text-data ${variant.oldPrice ? "text-danger" : "text-fg"}`}>{formatPrice(variant.price)}</span>
            <span className="data text-label text-fg-secondary">{formatGrams(variant.grams)}</span>
          </div>
          {variant.inStock ? (
            <AddToCartButton status={status} onClick={addToCart} className="w-40" />
          ) : (
            <a href="#gelince-haber-ver" className="inline-flex h-12 w-40 items-center justify-center border border-line-strong text-button text-fg">
              Gelince haber ver
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
