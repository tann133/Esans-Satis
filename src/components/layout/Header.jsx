"use client";
import { useState } from "react";
import Link from "next/link";
import { Search, Heart, User, ShoppingBag, Menu, X, ChevronDown } from "lucide-react";
import { useScrollDirection } from "@/hooks/useScrollDirection";
import { mainNav, submenus } from "@/data/site";
import { useCart } from "@/hooks/useCart";
import { useFavorites } from "@/hooks/useFavorites";
import { MiniCart } from "@/components/cart/MiniCart";
import { ThemeToggle } from "./ThemeToggle";
import { MobileMenu } from "./MobileMenu";

const iconButton = "flex size-11 items-center justify-center text-fg transition-colors duration-150 ease-enter hover:bg-surface-subtle";

function SearchForm({ id, className = "", autoFocus = false }) {
  return (
    <form role="search" action="/arama" className={`flex h-11 items-center gap-3 border border-line-strong bg-surface px-4 ${className}`}>
      <Search size={16} strokeWidth={1.5} className="shrink-0 text-fg-muted" aria-hidden />
      <label htmlFor={id} className="sr-only">Ara</label>
      <input
        id={id}
        name="q"
        type="search"
        autoFocus={autoFocus}
        placeholder="Esans, parfüm, nota veya kod"
        className="w-full bg-transparent text-body text-fg placeholder:text-fg-muted focus-visible:outline-none lg:text-small"
      />
    </form>
  );
}

export function Header() {
  const scrolledDown = useScrollDirection();
  const [focusInside, setFocusInside] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  // Çekmece, arama açıkken veya odak header'dayken gizlenmez (motion.md §4)
  const hidden = scrolledDown && !focusInside && !menuOpen && !cartOpen && !searchOpen;
  const { count: cartCount } = useCart();
  const { count: favoriteCount } = useFavorites();

  return (
    <>
      <header
        data-hidden={hidden || undefined}
        onFocus={() => setFocusInside(true)}
        onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setFocusInside(false)}
        className="sticky top-0 z-40 border-b border-line bg-surface transition-transform duration-200 ease-enter data-[hidden]:-translate-y-full data-[hidden]:ease-exit"
      >
        <div className="site-container grid h-(--header-h) grid-cols-3 items-center gap-4 lg:flex lg:gap-8">
          <button type="button" aria-label="Menüyü aç" onClick={() => setMenuOpen(true)} className={`${iconButton} lg:hidden`}>
            <Menu size={20} strokeWidth={1.5} />
          </button>

          <Link href="/" className="justify-self-center text-h3 text-primary">Esans Satış</Link>

          <nav aria-label="Ana menü" className="hidden gap-6 self-stretch text-small text-fg-secondary lg:flex">
            {mainNav.map((item) =>
              item.children ? (
                // Üzerine gelince veya klavyeyle odaklanınca kategoriler açılır (CSS ile)
                <div key={item.href} className="group relative flex items-center">
                  {/* Başlık bir sayfaya gitmez; alt menü üzerine gelince veya tıklanınca (odak) açılır */}
                  <button type="button" aria-haspopup="true" className="flex min-h-11 items-center gap-1 transition-colors duration-150 ease-enter group-focus-within:text-fg group-hover:text-fg">
                    {item.label}
                    <ChevronDown size={14} strokeWidth={1.5} aria-hidden className="transition-transform duration-150 ease-enter group-focus-within:rotate-180 group-hover:rotate-180" />
                  </button>
                  <div className="invisible absolute top-full left-1/2 z-50 -translate-x-1/2 -translate-y-1 opacity-0 transition-[opacity,transform,visibility] duration-100 ease-exit group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-focus-within:duration-150 group-focus-within:ease-enter group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-hover:duration-150 group-hover:ease-enter">
                    <div className="flex w-64 flex-col border border-line bg-surface-raised py-2 shadow-popover">
                      <p className="eyebrow px-4 pb-2">{item.group}</p>
                      <ul className="flex flex-col divide-y divide-line-subtle">
                        {submenus[item.children].map((c) => (
                          <li key={c.href}>
                            <Link href={c.href} className="flex flex-col px-4 py-2 transition-colors duration-150 ease-enter hover:bg-surface-subtle">
                              <span className="text-body font-medium text-fg">{c.label}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ) : (
                <Link key={item.href} href={item.href} className="flex min-h-11 items-center transition-colors duration-150 ease-enter hover:text-fg">
                  {item.label}
                </Link>
              ),
            )}
          </nav>

          <SearchForm id="header-search" className="ml-auto hidden w-72 lg:flex" />

          <div className="flex items-center justify-self-end gap-2">
            <button
              type="button"
              aria-label={searchOpen ? "Aramayı kapat" : "Ara"}
              aria-expanded={searchOpen}
              aria-controls="mobile-search"
              onClick={() => setSearchOpen((o) => !o)}
              className={`${iconButton} lg:hidden`}
            >
              {searchOpen ? <X size={20} strokeWidth={1.5} /> : <Search size={20} strokeWidth={1.5} />}
            </button>
            <div className="hidden lg:block"><ThemeToggle /></div>
            <Link href="/favoriler" aria-label={`Favoriler, ${favoriteCount} esans`} className={`${iconButton} relative hidden lg:flex`}>
              <Heart size={20} strokeWidth={1.5} />
              {favoriteCount > 0 && <span className="data absolute top-1 right-1 text-label text-primary">{favoriteCount}</span>}
            </Link>
            <Link href="/hesabim" aria-label="Hesabım" className={`${iconButton} hidden lg:flex`}>
              <User size={20} strokeWidth={1.5} />
            </Link>
            <button type="button" aria-label={`Sepet, ${cartCount} ürün`} onClick={() => setCartOpen(true)} className={`${iconButton} relative`}>
              <ShoppingBag size={20} strokeWidth={1.5} />
              {cartCount > 0 && <span className="data absolute top-1 right-1 text-label text-primary">{cartCount}</span>}
            </button>
          </div>
        </div>

        {/* Mobil arama: header'ın altında tam genişlikte (layout.md §7) */}
        {searchOpen && (
          <div id="mobile-search" className="border-t border-line py-3 lg:hidden">
            <div className="site-container">
              <SearchForm id="mobile-search-input" autoFocus />
            </div>
          </div>
        )}
      </header>

      <MobileMenu open={menuOpen} onOpenChange={setMenuOpen} />
      <MiniCart open={cartOpen} onOpenChange={setCartOpen} />
    </>
  );
}
