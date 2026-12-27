"use client";
import { useCallback, useMemo } from "react";
import { useStoredValue } from "./useStoredValue";

// Geçici sepet: tarayıcıda tutulur. Supabase ve üyelik bağlanınca sunucudaki sepetle değişecek;
// bileşenler yalnızca bu kancayı kullandığı için onlar değişmez.
const KEY = "cart";

const parse = (raw) => {
  try {
    const list = JSON.parse(raw ?? "[]");
    return Array.isArray(list) ? list : [];
  } catch { return []; }
};

const sameLine = (a, b) => a.code === b.code && a.grams === b.grams;

export function useCart() {
  const [raw, setRaw] = useStoredValue(KEY, "[]");
  const items = useMemo(() => parse(raw), [raw]);

  const write = useCallback((next) => setRaw(JSON.stringify(next)), [setRaw]);

  const add = useCallback((line, quantity = 1) => {
    const current = parse(localStorage.getItem(KEY));
    const existing = current.find((i) => sameLine(i, line));
    write(existing
      ? current.map((i) => (sameLine(i, line) ? { ...i, quantity: i.quantity + quantity } : i))
      : [...current, { ...line, quantity }]);
  }, [write]);

  const remove = useCallback((line) => {
    write(parse(localStorage.getItem(KEY)).filter((i) => !sameLine(i, line)));
  }, [write]);

  const count = items.reduce((sum, i) => sum + i.quantity, 0);
  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

  return { items, count, subtotal, add, remove };
}
