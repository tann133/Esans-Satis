import "server-only";
import { products } from "@/data/catalog";

// --- Karışım hesaplayıcı -----------------------------------------------------

// Hesaplayıcının esans listesi: yalnızca hesap için gereken alanlar
export async function getBlendEssences() {
  return products.map((p) => ({
    slug: p.slug,
    code: p.code,
    name: p.name,
    equivalent: `${p.equivalent.brand} ${p.equivalent.name}`,
    density: p.density,
    ifraMax: p.ifraMax,
  }));
}
