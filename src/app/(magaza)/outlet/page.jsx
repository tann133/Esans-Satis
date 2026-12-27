import { CatalogPage } from "@/components/filters/CatalogPage";

export const metadata = {
  title: "Outlet · Esans Satış",
  description: "Sınırlı stoklu outlet esanslar.",
};

export default function OutletPage({ searchParams }) {
  return (
    <CatalogPage
      searchParams={searchParams}
      pathname="/outlet"
      breadcrumb={[{ label: "Outlet" }]}
      eyebrow="Outlet"
      title="Outlet esanslar"
      text="Sınırlı stoklu esanslar; kalite ve belgeler diğer esanslarla aynıdır."
      preset={{ secki: ["outlet"] }}
    />
  );
}
