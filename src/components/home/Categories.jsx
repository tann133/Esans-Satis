import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { formatCount } from "@/lib/format";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function Categories({ categories }) {
  return (
    <section className="border-t border-line">
      <div className="site-container section-y">
        <SectionHeader eyebrow="Kategoriler" title="Ne hazırlamak istiyorsunuz?" />
        <ul className="grid grid-cols-1 border-t border-l border-line md:grid-cols-3">
          {categories.map((c) => (
            <li key={c.href} className="border-r border-b border-line">
              <Link href={c.href} className="flex h-full flex-col gap-3 p-6 transition-colors duration-150 ease-enter hover:bg-surface-subtle">
                <span className="data text-small text-fg-secondary">{formatCount(c.count)} esans</span>
                <h3 className="text-h3">{c.title}</h3>
                <p className="text-small text-fg-secondary">{c.text}</p>
                <span className="mt-auto flex items-center gap-2 pt-2 text-small text-primary">
                  İncele <ArrowRight size={16} strokeWidth={1.5} aria-hidden />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
