import { motto } from "@/data/site";
import { FooterGroups } from "./FooterGroups";

const groups = [
  { title: "Alışveriş", links: [["Parfüm esansı", "/esanslar/parfum"], ["Kolonya esansı", "/esanslar/kolonya"], ["Oda kokusu esansı", "/esanslar/oda-kokusu"], ["Yeni çıkanlar", "/yeni-cikanlar"], ["Son eklenenler", "/son-eklenenler"], ["İndirimdekiler", "/indirimdekiler"], ["Outlet", "/outlet"], ["Sipariş takibi", "/siparis-takibi"]] },
  { title: "Kurumsal", links: [["Hakkımızda", "/hakkimizda"], ["Toptan satış", "/toptan"], ["Rehber", "/rehber"], ["Nota sözlüğü", "/notalar"], ["İletişim", "/iletisim"]] },
  { title: "Yardım ve yasal", links: [["Sıkça sorulan sorular", "/sss"], ["İade ve değişim", "/iade"], ["Kargo ve teslimat", "/kargo"], ["Mesafeli satış sözleşmesi", "/mesafeli-satis"], ["KVKK", "/kvkk"]] },
];

// Footer her iki temada koyu mavi (surface-inverse).
// Mobilde marka satırı ve telif satırı her zaman açık; bağlantı grupları açılıp kapanır.
export function Footer() {
  return (
    <footer className="bg-surface-inverse text-fg-inverse">
      <div className="site-container grid grid-cols-1 gap-x-10 py-12 md:grid-cols-2 md:gap-y-10 md:py-16 lg:grid-cols-4">
        <div className="flex flex-col gap-3 pb-6 md:pb-0">
          <div className="flex flex-col gap-1">
            <span className="text-h3">Esans Satış</span>
            <span className="font-mono text-label text-fg-inverse-muted">{motto}</span>
          </div>
          <p className="text-small text-fg-inverse-muted">Saf parfüm, kolonya ve oda kokusu esansları. Seyreltilmemiş, belgeleri açık.</p>
        </div>
        <FooterGroups groups={groups} />
      </div>
      <div className="border-t border-line-inverse">
        <div className="site-container flex flex-col gap-2 py-6 text-small text-fg-inverse-muted md:flex-row md:justify-between">
          <p>© 2026 Esans Satış · Tüm hakları saklıdır.</p>
          <p className="font-mono text-label">Visa · Mastercard · Troy</p>
        </div>
      </div>
    </footer>
  );
}
