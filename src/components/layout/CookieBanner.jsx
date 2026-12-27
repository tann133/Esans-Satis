"use client";
import Link from "next/link";
import { useStoredValue } from "@/hooks/useStoredValue";
import { Button } from "@/components/ui/Button";

// Çerez bildirimi: alt kenarda sakin şerit; "Reddet" ve "Kabul et" eşit ağırlıkta (site-scope §2).
// Karar tarayıcıda saklanır. Analitik/pazarlama çerezleri yalnızca "accepted" ise yüklenmeli.
export const COOKIE_CONSENT_KEY = "cookie-consent";

export function CookieBanner() {
  const [consent, setConsent] = useStoredValue(COOKIE_CONSENT_KEY, "__server__");
  if (consent !== null) return null;

  return (
    <div role="region" aria-label="Çerez bildirimi" className="fixed inset-x-0 bottom-0 z-80 border-t border-line bg-surface-raised">
      <div className="site-container flex flex-col gap-4 py-4 pb-[max(16px,env(safe-area-inset-bottom))] md:flex-row md:items-center md:justify-between md:gap-8">
        <p className="max-w-prose text-small text-fg-secondary">
          Sitenin çalışması için gerekli çerezleri kullanıyoruz. İzin verirseniz deneyiminizi iyileştirmek için ek çerezler de kullanırız.{" "}
          <Link href="/cerez-politikasi" className="text-primary transition-colors duration-150 ease-enter hover:text-primary-hover">Çerez politikası</Link>
        </p>
        <div className="grid shrink-0 grid-cols-2 gap-3">
          <Button variant="secondary" onClick={() => setConsent("rejected")}>Reddet</Button>
          <Button variant="secondary" onClick={() => setConsent("accepted")}>Kabul et</Button>
        </div>
      </div>
    </div>
  );
}
