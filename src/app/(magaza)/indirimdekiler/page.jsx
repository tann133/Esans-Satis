import { CatalogPage } from "@/components/filters/CatalogPage";

export const metadata = {
  title: "İndirimdeki esanslar · Esans Satış",
  description: "İndirimli parfüm, kolonya ve oda kokusu esansları.",
};

export default function SalePage({ searchParams }) {
  return (
    <CatalogPage
      searchParams={searchParams}
      pathname="/indirimdekiler"
      breadcrumb={[{ label: "İndirimdekiler" }]}
      eyebrow="Kampanya"
      title="İndirimdeki esanslar"
      text="İndirim stoklar tükenene kadar geçerlidir. Fiyatlara KDV dahildir."
      preset={{ secki: ["indirim"] }}
    />
  );
}
