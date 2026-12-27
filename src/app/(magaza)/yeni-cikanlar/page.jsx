import { CatalogPage } from "@/components/filters/CatalogPage";

export const metadata = {
  title: "Yeni çıkan esanslar · Esans Satış",
  description: "Piyasaya yeni çıkan parfümlerin muadil esansları.",
};

// Muadil parfümün çıkış tarihine göre (site-scope §4)
export default function NewReleasesPage({ searchParams }) {
  return (
    <CatalogPage
      searchParams={searchParams}
      pathname="/yeni-cikanlar"
      breadcrumb={[{ label: "Yeni çıkanlar" }]}
      eyebrow="Yeni çıkanlar"
      title="Yeni çıkan parfümlerin esansları"
      text="Piyasaya yeni çıkan parfümlerin muadilleri; en yeniden eskiye."
      preset={{ secki: ["yeni-cikan"] }}
      defaultSort="yeni-cikanlar"
    />
  );
}
