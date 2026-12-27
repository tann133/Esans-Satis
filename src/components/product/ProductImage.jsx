"use client";
import { useState } from "react";
import Image from "next/image";
import { ProductLabel } from "./ProductLabel";
import { FavoriteButton } from "./FavoriteButton";

// Görsel her iki temada açık zeminde durur; üzerindeki öğeler açık tema renklerini kullanır (colors.md §6)
export function ProductImage({ product, sizes = "(width >= 1024px) 33vw, 50vw", priority = false, favorite = true, children }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div data-theme="light" className="relative aspect-4/5 overflow-hidden bg-placeholder">
      {product.image ? (
        <Image
          src={product.image}
          alt={product.alt ?? product.name}
          fill
          sizes={sizes}
          priority={priority}
          onLoad={() => setLoaded(true)}
          className={`object-cover transition-opacity duration-300 ease-enter ${loaded ? "opacity-100" : "opacity-0"}`}
        />
      ) : (
        <span className="data text-data absolute inset-0 flex items-center justify-center text-fg-muted">{product.code}</span>
      )}
      <ProductLabel type={product.label} />
      {favorite && <FavoriteButton product={product} />}
      {children}
    </div>
  );
}
