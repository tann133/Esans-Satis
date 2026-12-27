import { Suspense } from "react";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { CatalogHeading } from "./CatalogHeading";
import { Catalog, CatalogSkeleton } from "./Catalog";

// Katalog modundaki her sayfanın iskeleti: breadcrumb, başlık bloğu, filtreli sonuçlar
export function CatalogPage({ searchParams, pathname, breadcrumb, eyebrow, title, text, preset, hiddenGroups, groupOptions, defaultSort }) {
  return (
    <div className="site-container">
      <Breadcrumb items={[{ label: "Ana sayfa", href: "/" }, ...breadcrumb]} />
      <CatalogHeading eyebrow={eyebrow} title={title} text={text} />
      <div className="pb-24">
        <Suspense fallback={<CatalogSkeleton />}>
          <Catalog
            searchParams={searchParams}
            pathname={pathname}
            preset={preset}
            hiddenGroups={hiddenGroups}
            groupOptions={groupOptions}
            defaultSort={defaultSort}
          />
        </Suspense>
      </div>
    </div>
  );
}
