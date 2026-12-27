import Link from "next/link";
import { EQUIVALENT_SUFFIX, equivalentText } from "./equivalentText";

const sizes = {
  // Katalog kartı ve küçük galeri kartı
  default: { title: "text-small", brand: "text-small", name: "text-small font-medium", suffix: "text-label" },
  // Büyük galeri kartı
  large: { title: "text-body", brand: "text-body", name: "text-body font-medium", suffix: "text-small" },
};

// 1. satır: parfüm markası · 2. satır: parfüm adı + soluk ibare.
// h3 varsayılan olarak H3 boyutundadır; satır yüksekliği şişmesin diye başlığa içerikle aynı boyut verilir.
// `spacing`: marka ile parfüm adı arasındaki boşluk (galeri kartında biraz daha geniş)
export function EquivalentTitle({ product, size = "default", spacing = "" }) {
  const s = sizes[size];
  return (
    <h3 className={`${s.title} flex flex-col leading-tight ${spacing}`} title={equivalentText(product)}>
      <span className={`${s.brand} leading-tight line-clamp-1 text-fg-secondary`}>{product.equivalent.brand}</span>
      <Link href={`/esans/${product.slug}`} className="line-clamp-2 leading-tight after:absolute after:inset-0">
        <span className={`${s.name} leading-tight text-fg`}>{product.equivalent.name}</span>{" "}
        <span className={`${s.suffix} leading-tight text-fg-muted`}>{EQUIVALENT_SUFFIX}</span>
      </Link>
    </h3>
  );
}
