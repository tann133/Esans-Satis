import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { CookieBanner } from "@/components/layout/CookieBanner";
import { TopBar } from "@/components/layout/TopBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { announcement } from "@/data/site";

// Mağaza sayfalarının ortak iskeleti (layout.md §7). Ödeme adımları kendi sade header'ını kullanacak.
export default function StoreLayout({ children }) {
  return (
    <>
      <AnnouncementBar announcement={announcement} />
      <TopBar />
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <CookieBanner />
    </>
  );
}
