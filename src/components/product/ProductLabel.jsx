const labels = {
  sale: { text: "İndirimde", className: "border-danger text-danger" },
  new: { text: "Yeni", className: "border-primary text-primary" },
  outlet: { text: "Outlet", className: "border-fg text-fg" },
};

// Kartta en fazla bir etiket; öncelik veride belirlenir (İndirimde → Yeni → Outlet)
export function ProductLabel({ type }) {
  const label = labels[type];
  if (!label) return null;
  return <span className={`eyebrow absolute top-2 left-2 border bg-surface px-2 md:top-3 md:left-3 ${label.className}`}>{label.text}</span>;
}
