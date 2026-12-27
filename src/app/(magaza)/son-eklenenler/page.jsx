import { CatalogPage } from "@/components/filters/CatalogPage";

export const metadata = {
  title: "Son eklenen esanslar · Esans Satış",
  description: "Kataloğa en son eklenen esanslar.",
};

// Kataloğa eklenme tarihine göre (site-scope §4)
export default function RecentlyAddedPage({ searchParams }) {
  return (
    <CatalogPage
      searchParams={searchParams}
      pathname="/son-eklenenler"
      breadcrumb={[{ label: "Son eklenenler" }]}
      eyebrow="Son eklenenler"
      title="Kataloğa son eklenen esanslar"
      text="Kataloğumuza yeni giren esanslar; en yeniden eskiye."
      preset={{ secki: ["son-eklenen"] }}
      defaultSort="son-eklenenler"
    />
  );
}
