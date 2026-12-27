import Link from "next/link";
import { Accordion } from "@base-ui/react/accordion";
import { ChevronDown, Heart, User, Package, MessageCircle } from "lucide-react";

const accountIcons = { "/favoriler": Heart, "/hesabim": User, "/siparis-takibi": Package, "/iletisim": MessageCircle };
import { Sheet } from "@/components/ui/Sheet";
import { mainNav, submenus, accountNav } from "@/data/site";
import { ThemeToggle } from "./ThemeToggle";

const titleRow = "flex min-h-12 flex-1 items-center px-5 text-h3 transition-colors duration-150 ease-enter hover:bg-surface-subtle";
const row = "flex min-h-11 items-center gap-3 px-5 transition-colors duration-150 ease-enter hover:bg-surface-subtle";

// Mobil menü: soldan açılan çekmece.
export function MobileMenu({ open, onOpenChange }) {
  const close = () => onOpenChange(false);

  return (
    <Sheet
      open={open}
      onOpenChange={onOpenChange}
      side="left"
      width="w-4/5 max-w-xs"
      headerAction={<ThemeToggle />}
      title={
        <Link href="/" onClick={close} className="text-primary">
          Esans Satış<span className="sr-only"> · Menü</span>
        </Link>
      }
    >
      {/* Alt menüsü olan başlıklar açılıp kapanır, ilk açılışta kapalıdır. Başlık bir sayfaya gitmez, yalnızca alt menüyü açar. */}
      <nav aria-label="Ana menü" className="py-3">
        <Accordion.Root multiple defaultValue={["/esanslar"]} className="flex flex-col">
          {mainNav.map((item) =>
            item.children ? (
              <Accordion.Item key={item.href} value={item.href} className="flex flex-col">
                <Accordion.Header>
                  <Accordion.Trigger className={`group ${titleRow} w-full justify-between pr-5 text-left`}>
                    {item.label}
                    <ChevronDown size={18} strokeWidth={1.5} aria-hidden className="shrink-0 text-fg-secondary transition-transform duration-250 ease-enter group-data-[panel-open]:rotate-180" />
                  </Accordion.Trigger>
                </Accordion.Header>
                <Accordion.Panel className="h-(--accordion-panel-height) overflow-hidden transition-[height] duration-250 ease-enter data-[starting-style]:h-0 data-[ending-style]:h-0 data-[ending-style]:duration-175 data-[ending-style]:ease-exit">
                  <ul className="mx-5 mb-2 flex flex-col divide-y divide-line-subtle border-l border-line">
                    {submenus[item.children].map((c) => (
                      <li key={c.href}>
                        <Link href={c.href} onClick={close} className="flex min-h-11 items-center pl-4 pr-5 text-body text-fg transition-colors duration-150 ease-enter hover:bg-surface-subtle">
                          {c.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </Accordion.Panel>
              </Accordion.Item>
            ) : (
              <Link key={item.href} href={item.href} onClick={close} className={titleRow}>{item.label}</Link>
            ),
          )}
        </Accordion.Root>
      </nav>

      <div className="flex flex-col border-t border-line py-3">
        {accountNav.map((item) => {
          const Icon = accountIcons[item.href];
          return (
            <Link key={item.href} href={item.href} onClick={close} className={`${row} text-small text-fg-secondary`}>
              {Icon && <Icon size={18} strokeWidth={1.5} aria-hidden className="shrink-0" />}
              {item.label}
            </Link>
          );
        })}
      </div>
    </Sheet>
  );
}
