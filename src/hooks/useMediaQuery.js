"use client";
import { useCallback, useSyncExternalStore } from "react";

// Ekran genişliği gibi bir medya sorgusunu izler. Sunucuda ve ilk çizimde `serverValue` döner.
export function useMediaQuery(query, serverValue = false) {
  const subscribe = useCallback((cb) => {
    const mq = window.matchMedia(query);
    mq.addEventListener("change", cb);
    return () => mq.removeEventListener("change", cb);
  }, [query]);
  return useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, () => serverValue);
}

// Tailwind `lg:` kırılımı (1024 px)
export const WIDE_QUERY = "(min-width: 1024px)";
