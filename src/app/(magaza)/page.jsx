import { Hero } from "@/components/home/Hero";
import { Categories } from "@/components/home/Categories";
import { GallerySection } from "@/components/home/GallerySection";
import { FeaturedTabs } from "@/components/home/FeaturedTabs";
import { ScentFinder } from "@/components/home/ScentFinder";
import { GuidesSection } from "@/components/home/GuidesSection";
import { ReviewsSection } from "@/components/home/ReviewsSection";
import { TrustBand } from "@/components/home/TrustBand";
import { RequestAndNewsletter } from "@/components/home/RequestAndNewsletter";
import * as data from "@/data/home";
import { getCollectionShowcase } from "@/lib/showcase";

// Bölüm sırası: galeri ve katalog bölümleri sırayla gelir, iki katalog art arda gelmez (layout.md §8)
export default async function Home() {
  const showcase = await getCollectionShowcase();

  return (
    <>
      <Hero hero={data.hero} />
      <Categories categories={data.categories} />
      <GallerySection
        eyebrow="Yeni çıkanlar"
        title="Bu sezonun parfümleri, esans olarak"
        link={{ label: "Tümünü gör", href: "/yeni-cikanlar" }}
        products={data.newArrivals}
      />
      <FeaturedTabs groups={showcase} />
      <GallerySection
        eyebrow={data.season.eyebrow}
        title={data.season.title}
        text={data.season.text}
        link={{ label: "Tümünü gör", href: "/esanslar/parfum?mevsim=kis" }}
        products={data.season.products}
      />
      <ScentFinder profiles={data.profiles} moreFamilies={data.moreFamilies} notes={data.notes} />
      <GuidesSection guides={data.guides} />
      <ReviewsSection summary={data.reviewSummary} reviews={data.reviews} />
      <TrustBand items={data.trust} />
      <RequestAndNewsletter />
    </>
  );
}
