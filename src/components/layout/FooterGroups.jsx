"use client";
import Link from "next/link";
import { Accordion } from "@base-ui/react/accordion";
import { ChevronDown } from "lucide-react";

// Footer bağlantı grupları. Mobilde açılıp kapanan bölümler (hepsi kapalı gelir);
// tablet ve masaüstünde CSS ile her zaman açık sütunlar (layout.md §7).
// Kapalı paneller hidden="until-found" alır; Tailwind'in [hidden] için !important kuralına takılmadığı için
// geniş ekranda CSS ile görünür yapılabilir.
export function FooterGroups({ groups }) {
  return (
    <Accordion.Root multiple hiddenUntilFound className="contents">
      {groups.map((group) => (
        <Accordion.Item key={group.title} value={group.title} className="border-b border-line-inverse md:border-0">
          <Accordion.Header>
            <Accordion.Trigger className="group flex min-h-12 w-full items-center justify-between text-left md:pointer-events-none md:mb-2 md:min-h-0">
              <span className="font-mono text-label text-fg-inverse-muted md:text-label">{group.title}</span>
              <ChevronDown size={16} strokeWidth={1.5} aria-hidden className="text-fg-inverse-muted transition-transform duration-250 ease-enter group-data-[panel-open]:rotate-180 md:hidden" />
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Panel className="h-(--accordion-panel-height) overflow-hidden transition-[height] duration-250 ease-enter data-[starting-style]:h-0 data-[ending-style]:h-0 data-[ending-style]:duration-175 data-[ending-style]:ease-exit md:block! md:h-auto! md:overflow-visible md:[content-visibility:visible]!">
            <nav aria-label={group.title} className="flex flex-col pb-3 md:pb-0">
              {group.links.map(([label, href]) => (
                <Link key={href} href={href} className="flex min-h-11 items-center text-small hover:underline lg:min-h-8">{label}</Link>
              ))}
            </nav>
          </Accordion.Panel>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}
