"use client";
import { useCallback, useMemo } from "react";
import { useStoredValue } from "./useStoredValue";

// Geçici favori listesi: tarayıcıda tutulur. Üyelik gelince hesaba bağlanacak;
// bileşenler yalnızca bu kancayı kullandığı için onlar değişmez.
const KEY = "favorites";
const SERVER = "__server__";

const parse = (raw) => {
  try {
    const list = JSON.parse(raw ?? "[]");
    return Array.isArray(list) ? list : [];
  } catch { return []; }
};

// Kartın ihtiyaç duyduğu alanlar; eklenme zamanıyla birlikte saklanır
const toEntry = (p) => ({
  code: p.code, slug: p.slug, name: p.name, equivalent: p.equivalent, quality: p.quality, gender: p.gender,
  price: p.price, oldPrice: p.oldPrice ?? null, rating: p.rating, reviews: p.reviews, label: p.label ?? null,
  image: p.image ?? null, addedAt: Date.now(),
});

export function useFavorites() {
  const [raw, setRaw] = useStoredValue(KEY, SERVER);
  const ready = raw !== SERVER;
  const items = useMemo(() => (ready ? parse(raw) : []), [raw, ready]);

  const write = useCallback((next) => setRaw(JSON.stringify(next)), [setRaw]);
  const current = () => parse(localStorage.getItem(KEY));

  const has = useCallback((code) => items.some((i) => i.code === code), [items]);

  const toggle = useCallback((product) => {
    const list = current();
    write(list.some((i) => i.code === product.code)
      ? list.filter((i) => i.code !== product.code)
      : [toEntry(product), ...list]);
  }, [write]);

  const remove = useCallback((code) => write(current().filter((i) => i.code !== code)), [write]);
  const clear = useCallback(() => write([]), [write]);

  return { ready, items, count: items.length, has, toggle, remove, clear };
}
