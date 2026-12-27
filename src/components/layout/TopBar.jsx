import Link from "next/link";
import { motto } from "@/data/site";

// Masaüstünde görünür; mobilde güven cümleleri footer'a ve ürün sayfasına iner (site-scope §2)
export function TopBar() {
  return (
    <div className="hidden border-b border-line bg-surface-subtle lg:block">
      <div className="site-container flex h-(--topbar-h) items-center justify-between text-small text-fg-secondary">
        <p className="font-mono tracking-wide">{motto} · Dünya Esansları</p>
        <nav aria-label="Yardım" className="flex gap-6">
          <Link href="/siparis-takibi" className="transition-colors duration-150 ease-enter hover:text-fg">Sipariş takibi</Link>
          <Link href="/iletisim" className="transition-colors duration-150 ease-enter hover:text-fg">İletişim</Link>
        </nav>
      </div>
    </div>
  );
}
