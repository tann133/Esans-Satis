import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { CatalogHeading } from "@/components/filters/CatalogHeading";
import { FavoritesView } from "@/components/favorites/FavoritesView";
import { featuredProducts } from "@/lib/catalog";

export const metadata = {
  title: "Favorilerim · Esans Satış",
  description: "Beğendiğiniz esanslar, koku profiliniz ve size özel öneriler.",
  robots: { index: false },
};

export default async function FavoritesPage() {
  // Favori yokken gösterilecek öneriler
  const popular = await featuredProducts(4);

  return (
    <>
      <div className="site-container">
        <Breadcrumb items={[{ label: "Ana sayfa", href: "/" }, { label: "Favorilerim" }]} />
        <CatalogHeading
          eyebrow="Favoriler"
          title="Favorilerim"
          text="Beğendiğiniz esanslar burada. Favorilerinize göre koku profilinizi çıkarıp benzer esanslar öneriyoruz."
        />
      </div>
      <FavoritesView popular={popular} />
    </>
  );
}
