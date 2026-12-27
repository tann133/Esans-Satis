"use client";
import { useState } from "react";
import { formatGrams } from "@/lib/format";

// Stokta olmayan gramaj için "Gelince haber ver" (site-scope §7).
// Üye ise tek tıkla olacak; şimdilik e-posta veya telefon istenir. Gönderim Supabase bağlanınca eklenecek.
export function NotifyForm({ grams }) {
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <p id="gelince-haber-ver" role="status" className="bg-success-bg p-4 text-small text-success">
        Teşekkürler. {formatGrams(grams)} stoğa girdiğinde size haber vereceğiz.
      </p>
    );
  }

  return (
    <form
      id="gelince-haber-ver"
      onSubmit={(e) => { e.preventDefault(); setSent(true); }}
      className="flex scroll-mt-(--sticky-top) flex-col gap-3 border border-line p-5"
    >
      <p className="text-body"><span className="data">{formatGrams(grams)}</span> şu an stokta yok.</p>
      <label htmlFor="notify-contact" className="text-small font-medium">Stoğa girince haber verelim</label>
      <input
        id="notify-contact"
        name="contact"
        required
        placeholder="E-posta veya telefon"
        className="h-12 w-full border border-line-strong bg-surface px-4 text-body text-fg placeholder:text-fg-muted"
      />
      <button type="submit" className="inline-flex h-12 items-center justify-center bg-primary px-6 text-button text-on-primary transition-colors duration-150 ease-enter hover:bg-primary-hover active:bg-primary-active">
        Gelince haber ver
      </button>
    </form>
  );
}
