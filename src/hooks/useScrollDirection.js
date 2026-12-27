"use client";
import { useEffect, useState } from "react";

// motion.md §4 Header: ilk 80 px'te görünür, 8 px'ten fazla kaydırınca yön değişir
export function useScrollDirection({ top = 80, threshold = 8 } = {}) {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (y < top) { setHidden(false); last = y; return; }
      if (Math.abs(y - last) < threshold) return;
      setHidden(y > last);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [top, threshold]);

  return hidden;
}
