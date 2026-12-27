"use client";
import Link from "next/link";
import { X } from "lucide-react";
import { useCart } from "@/hooks/useCart";
import { Sheet } from "@/components/ui/Sheet";
import { Button } from "@/components/ui/Button";
import { formatPrice, formatGrams } from "@/lib/format";
import { EQUIVALENT_SUFFIX } from "@/components/product/equivalentText";
import { freeShippingLimit } from "@/data/site";

// Mini sepet: sepet ikonuna tıklayınca sağdan açılır. Sepete eklerken açılmaz (motion.md §4).
export function MiniCart({ open, onOpenChange }) {
  const { items, subtotal, remove } = useCart();
  const remaining = freeShippingLimit - subtotal;
  const close = () => onOpenChange(false);

  return (
    <Sheet
      open={open}
      onOpenChange={onOpenChange}
      side="right"
      title="Sepetim"
      footer={items.length > 0 && (
        <div className="flex flex-col gap-4">
          <p className="text-small text-fg-secondary">
            {remaining > 0
              ? <>Ücretsiz kargo için <span className="data text-fg">{formatPrice(remaining)}</span> kaldı.</>
              : "Kargonuz ücretsiz."}
          </p>
          <div className="flex items-baseline justify-between">
            <span className="text-body">Ara toplam</span>
            <span className="data text-data">{formatPrice(subtotal)}</span>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Button href="/sepet" variant="secondary" onClick={close}>Sepete git</Button>
            <Button href="/odeme" onClick={close}>Ödemeye geç</Button>
          </div>
        </div>
      )}
    >
      {items.length === 0 ? (
        <div className="flex flex-col items-start gap-4 p-5">
          <p className="text-body">Sepetiniz boş.</p>
          <Button href="/esanslar/parfum" variant="secondary" onClick={close}>Esansları keşfet</Button>
        </div>
      ) : (
        <ul className="flex flex-col">
          {items.map((item) => (
            <li key={`${item.code}-${item.grams}`} className="flex gap-4 border-b border-line-subtle p-5">
              <div data-theme="light" className="flex aspect-4/5 w-16 shrink-0 items-center justify-center bg-placeholder">
                <span className="data text-label text-fg-muted">{item.code}</span>
              </div>
              <div className="flex min-w-0 flex-1 flex-col gap-1">
                <Link href={`/esans/${item.slug}`} onClick={close} className="flex flex-col leading-snug">
                  <span className="text-small text-fg-secondary">{item.equivalent.brand}</span>
                  <span className="text-small font-medium">
                    {item.equivalent.name} <span className="text-label text-fg-muted">{EQUIVALENT_SUFFIX}</span>
                  </span>
                </Link>
                <p className="data text-small text-fg-secondary">
                  {item.quality} · {formatGrams(item.grams)} · {item.quantity} adet
                </p>
                <div className="mt-auto flex items-center justify-between gap-2">
                  <p className="data text-data">{formatPrice(item.price * item.quantity)}</p>
                  <button
                    type="button"
                    onClick={() => remove(item)}
                    aria-label={`${item.equivalent.brand} ${item.equivalent.name}, ${formatGrams(item.grams)}: sepetten çıkar`}
                    className="flex size-11 items-center justify-center text-fg-secondary transition-colors duration-150 ease-enter hover:text-fg"
                  >
                    <X size={16} strokeWidth={1.5} />
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </Sheet>
  );
}
