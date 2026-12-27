import { SectionHeader } from "@/components/ui/SectionHeader";
import { GalleryCard } from "@/components/product/GalleryCard";

// Galeri: geniş ekranda 5 eşit sütun; mobil ve tablette 2 sütun (2×2, 5. ürün gizli)
export function GallerySection({ eyebrow, title, text, link, products }) {
  return (
    <section className="border-t border-line">
      <div className="site-container section-y">
        <SectionHeader eyebrow={eyebrow} title={title} text={text} link={link} />
        <div className="grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-5">
          {products.slice(0, 5).map((p, i) => (
            <div key={p.code} className={i === 4 ? "hidden h-full lg:block" : "h-full"}>
              <GalleryCard product={p} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
