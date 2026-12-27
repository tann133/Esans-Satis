"use client";
import { useCallback, useSyncExternalStore } from "react";

// localStorage'daki bir değeri okur ve yazar; aynı sekmedeki diğer bileşenler de güncellenir.
// Sunucuda ve depolama kapalıyken `serverValue` döner.
const EVENT = "stored-value-change";

const subscribe = (cb) => {
  window.addEventListener("storage", cb);
  window.addEventListener(EVENT, cb);
  return () => {
    window.removeEventListener("storage", cb);
    window.removeEventListener(EVENT, cb);
  };
};

const read = (key) => {
  try { return localStorage.getItem(key); } catch { return null; }
};

export function useStoredValue(key, serverValue = null) {
  const value = useSyncExternalStore(subscribe, () => read(key), () => serverValue);

  const setValue = useCallback((next) => {
    try { localStorage.setItem(key, next); } catch {}
    window.dispatchEvent(new Event(EVENT));
  }, [key]);

  return [value, setValue];
}
