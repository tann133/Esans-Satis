import { Suspense } from "react";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { CatalogHeading } from "@/components/filters/CatalogHeading";
import { BlendCalculator } from "@/components/blend/BlendCalculator";
import { getBlendEssences } from "@/lib/blend-essences";

export const metadata = {
  title: "Karışım hesaplayıcı · Esans Satış",
  description: "Parfüm hazırlarken esans, alkol, su ve ek hammaddelerin gram ve ml miktarlarını kütleye göre hesaplayın.",
};

// ?esans=<slug> ile gelinirse (ör. ürün sayfasından) esans hazır seçili gelir
async function Calculator({ searchParams }) {
  const { esans } = await searchParams;
  const essences = await getBlendEssences();
  return <BlendCalculator essences={essences} initialSlug={typeof esans === "string" ? esans : undefined} />;
}

export default function BlendCalculatorPage({ searchParams }) {
  return (
    <div className="site-container pb-24">
      <Breadcrumb items={[{ label: "Ana sayfa", href: "/" }, { label: "Karışım hesaplayıcı" }]} />
      <CatalogHeading
        eyebrow="Araç"
        title="Karışım hesaplayıcı"
        text="Esansı, alkol derecesini, suyu ve ek hammaddeleri seçin; her maddenin kaç gram tartılacağını kütleye göre hesaplayalım."
      />
      <Suspense fallback={<div className="h-96 bg-skeleton" aria-hidden />}>
        <Calculator searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
