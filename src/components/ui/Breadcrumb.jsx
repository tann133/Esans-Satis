import Link from "next/link";

// Breadcrumb: header'ın altında 20 px üst boşlukla; mobilde tek satır, taşarsa baştan kısalır (layout.md §7)
export function Breadcrumb({ items }) {
  return (
    <nav aria-label="Konum" className="pt-5">
      <ol className="flex min-w-0 items-center gap-2 overflow-hidden text-small text-fg-secondary">
        {items.map((item, i) => {
          const last = i === items.length - 1;
          // Mobilde yalnızca son iki öğe görünür; öncekiler "…" olur
          const hideOnMobile = i < items.length - 2;
          return (
            <li key={item.label} className={`flex shrink-0 items-center gap-2 ${hideOnMobile ? "hidden md:flex" : ""} ${last ? "min-w-0 shrink" : ""}`}>
              {i === items.length - 2 && items.length > 2 && <span className="md:hidden" aria-hidden>… /</span>}
              {last ? (
                <span aria-current="page" className="truncate text-fg">{item.label}</span>
              ) : (
                <>
                  <Link href={item.href} className="flex min-h-11 items-center transition-colors duration-150 ease-enter hover:text-fg">{item.label}</Link>
                  <span aria-hidden>/</span>
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
