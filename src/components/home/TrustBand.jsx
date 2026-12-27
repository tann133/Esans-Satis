import { Droplet, FileCheck, ShieldCheck, Truck } from "lucide-react";

// Güven bandı — maddeler data/home.js'teki sırayla eşleşir
const icons = [Droplet, Truck, ShieldCheck, FileCheck];

export function TrustBand({ items }) {
  return (
    <section className="border-t border-line bg-surface-subtle">
      <div className="site-container py-12">
        <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {items.map((t, i) => {
            const Icon = icons[i];
            return (
              <li key={t} className="flex items-center gap-3">
                {Icon && <Icon size={20} strokeWidth={1.5} aria-hidden className="shrink-0 text-fg-secondary" />}
                <span className="text-body">{t}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
