"use client";
import { useState } from "react";
import { Accordion } from "@base-ui/react/accordion";
import { ChevronDown } from "lucide-react";

// Alt bölümler: masaüstünde hepsi açık, başlık 4 / içerik 8 sütun (layout.md §9).
// Mobilde açılıp kapanan bölümler; ilk bölüm (Notalar) açık gelir.
// Masaüstünde paneller CSS ile her zaman görünür kılınır, böylece sayfa yüklenirken kayma olmaz.
// Kapalı paneller hidden="until-found" alır (Tailwind'in [hidden] !important kuralına takılmaz).
export function DetailSections({ sections }) {
  const [open, setOpen] = useState([sections[0].id]);

  return (
    <Accordion.Root multiple hiddenUntilFound value={open} onValueChange={setOpen} className="border-b border-line">
      {sections.map((s, i) => (
        <Accordion.Item key={s.id} value={s.id} id={s.id} className="scroll-mt-(--sticky-top) border-t border-line">
          <div className="grid grid-cols-4 gap-x-4 md:grid-cols-8 md:gap-x-6 lg:grid-cols-12 lg:py-16">
            <Accordion.Header className="col-span-4 md:col-span-8 lg:col-span-4">
              <Accordion.Trigger className="group flex min-h-16 w-full items-center gap-4 text-left lg:pointer-events-none lg:min-h-0 lg:items-start">
                <span className="data text-small text-fg-secondary">{String(i + 1).padStart(2, "0")}</span>
                <span className="flex-1 text-h2">{s.title}</span>
                <ChevronDown size={20} strokeWidth={1.5} aria-hidden className="text-fg-secondary transition-transform duration-250 ease-enter group-data-[panel-open]:rotate-180 lg:hidden" />
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Panel className="col-span-4 h-(--accordion-panel-height) overflow-hidden transition-[height] duration-250 ease-enter data-[starting-style]:h-0 data-[ending-style]:h-0 data-[ending-style]:duration-175 data-[ending-style]:ease-exit md:col-span-8 lg:col-span-8 lg:block! lg:h-auto! lg:overflow-visible lg:[content-visibility:visible]!">
              <div className="pt-2 pb-10 lg:p-0">{s.content}</div>
            </Accordion.Panel>
          </div>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}
