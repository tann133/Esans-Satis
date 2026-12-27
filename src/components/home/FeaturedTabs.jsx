"use client";
import { Tabs } from "@base-ui/react/tabs";
import { SectionHeader, TextLink } from "@/components/ui/SectionHeader";
import { ProductCard } from "@/components/product/ProductCard";

export function FeaturedTabs({ groups }) {
  return (
    <section className="border-t border-line">
      <div className="site-container section-y">
        <SectionHeader eyebrow="Seçkiler" title="Öne çıkan esanslar" link={{ label: "Parfüm esansları", href: "/esanslar/parfum" }} />
        <Tabs.Root defaultValue={groups[0].id} className="flex flex-col gap-8">
          {/* Tek satır, sade sekmeler; seçili sekmenin altında çizgi. Sığmazsa yana kaydırılır */}
          <Tabs.List aria-label="Seçkiler" className="flex gap-4 overflow-x-auto border-b border-line [scrollbar-width:none] md:gap-8">
            {groups.map((g) => (
              <Tabs.Tab
                key={g.id}
                value={g.id}
                className="flex h-11 shrink-0 items-center whitespace-nowrap border-b border-transparent text-button text-fg-secondary transition-colors duration-150 ease-enter hover:text-fg data-[active]:border-primary data-[active]:text-primary"
              >
                {g.title}
              </Tabs.Tab>
            ))}
          </Tabs.List>
          {groups.map((g) => (
            <Tabs.Panel key={g.id} value={g.id} className="flex flex-col gap-6">
              <div className="grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-5">
                {/* Mobilde 4 öneri; tablet ve üstünde hepsi */}
                {g.products.map((p, i) => (
                  <div key={p.code} className={i >= 4 ? "hidden md:block" : undefined}>
                    <ProductCard product={p} />
                  </div>
                ))}
              </div>
              <TextLink href={g.href} className="self-center">{g.title} seçkisinin tümü</TextLink>
            </Tabs.Panel>
          ))}
        </Tabs.Root>
      </div>
    </section>
  );
}
