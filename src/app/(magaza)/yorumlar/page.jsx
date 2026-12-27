import { Suspense } from "react";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { CatalogHeading } from "@/components/filters/CatalogHeading";
import { ReviewsView } from "@/components/review/ReviewsView";
import { queryReviews } from "@/lib/reviews";
import { parseReviewParams } from "@/lib/review-params";

export const metadata = {
  title: "Müşteri yorumları · Esans Satış",
  description: "Esanslarımızı satın alan müşterilerin doğrulanmış yorumları ve puanları.",
};

async function Reviews({ searchParams }) {
  const state = parseReviewParams(await searchParams);
  const data = await queryReviews(state);
  return <ReviewsView pathname="/yorumlar" state={state} data={data} />;
}

// Yükleniyor: sabit skeleton bloklar, animasyon yok
function ReviewsSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-6" aria-hidden>
      <div className="h-64 bg-skeleton lg:col-span-4" />
      <div className="flex flex-col gap-6 lg:col-span-8">
        {Array.from({ length: 4 }, (_, i) => <div key={i} className="h-32 bg-skeleton" />)}
      </div>
    </div>
  );
}

export default function ReviewsPage({ searchParams }) {
  return (
    <div className="site-container">
      <Breadcrumb items={[{ label: "Ana sayfa", href: "/" }, { label: "Yorumlar" }]} />
      <CatalogHeading
        eyebrow="Yorumlar"
        title="Müşteri yorumları"
        text="Esanslarımızı satın alan müşterilerin doğrulanmış yorumları ve puanları."
      />
      <div className="pb-24">
        <Suspense fallback={<ReviewsSkeleton />}>
          <Reviews searchParams={searchParams} />
        </Suspense>
      </div>
    </div>
  );
}
