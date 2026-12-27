// Yorumlar sayfasının adresle karşılığı: /yorumlar?puan=5,4&sirala=dusuk&sayfa=2

export const reviewSortOptions = [
  { value: "yeni", label: "En yeni" },
  { value: "yuksek", label: "En yüksek puan" },
  { value: "dusuk", label: "En düşük puan" },
];

export function parseReviewParams(searchParams = {}) {
  const get = (k) => (Array.isArray(searchParams[k]) ? searchParams[k][0] : searchParams[k]);
  const puan = (get("puan") ?? "").split(",").map(Number).filter((n) => n >= 1 && n <= 5);
  const sirala = reviewSortOptions.some((o) => o.value === get("sirala")) ? get("sirala") : "yeni";
  return { puan, sirala, sayfa: Math.max(1, Number(get("sayfa")) || 1) };
}

export function reviewHref(pathname, state) {
  const q = new URLSearchParams();
  if (state.puan.length) q.set("puan", [...state.puan].sort((a, b) => b - a).join(","));
  if (state.sirala !== "yeni") q.set("sirala", state.sirala);
  if (state.sayfa > 1) q.set("sayfa", String(state.sayfa));
  const s = q.toString().replace(/%2C/g, ",");
  return s ? `${pathname}?${s}` : pathname;
}
