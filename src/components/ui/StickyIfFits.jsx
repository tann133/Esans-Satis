"use client";
import { useEffect, useRef, useState } from "react";

// Masaüstünde sabit (sticky) öğe; ekrandan uzunsa sabit olmaz, normal akar (layout.md §7)
export function StickyIfFits({ children, className = "" }) {
  const ref = useRef(null);
  const [fits, setFits] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const check = () => {
      const top = parseFloat(getComputedStyle(el).getPropertyValue("--sticky-top")) || 96;
      setFits(el.offsetHeight + top <= window.innerHeight);
    };
    const ro = new ResizeObserver(check);
    ro.observe(el);
    window.addEventListener("resize", check);
    return () => { ro.disconnect(); window.removeEventListener("resize", check); };
  }, []);

  return (
    <div ref={ref} className={`${fits ? "lg:sticky lg:top-(--sticky-top) lg:z-10" : ""} ${className}`}>
      {children}
    </div>
  );
}
