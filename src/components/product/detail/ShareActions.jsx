"use client";
import { useState } from "react";
import { Link2, MessageCircle, HelpCircle } from "lucide-react";
import { contact } from "@/data/site";

const action = "flex min-h-11 items-center gap-2 text-small text-fg-secondary transition-colors duration-150 ease-enter hover:text-fg";

// "Bu esans hakkında soru sorun" (WhatsApp) ve paylaşma: linki kopyala, WhatsApp
export function ShareActions({ title }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {}
  };

  const shareWhatsApp = () => {
    const text = encodeURIComponent(`${title} ${window.location.href}`);
    window.open(`https://wa.me/?text=${text}`, "_blank", "noopener");
  };

  const question = encodeURIComponent(`Merhaba, "${title}" hakkında bir sorum var.`);

  return (
    <div className="flex flex-wrap gap-x-6 border-t border-line pt-4">
      <a href={`https://wa.me/${contact.whatsapp}?text=${question}`} target="_blank" rel="noopener" className={action}>
        <HelpCircle size={16} strokeWidth={1.5} aria-hidden /> Bu esans hakkında soru sorun
      </a>
      <button type="button" onClick={copy} className={action}>
        <Link2 size={16} strokeWidth={1.5} aria-hidden /> {copied ? "Link kopyalandı" : "Linki kopyala"}
      </button>
      <button type="button" onClick={shareWhatsApp} className={action}>
        <MessageCircle size={16} strokeWidth={1.5} aria-hidden /> WhatsApp ile paylaş
      </button>
    </div>
  );
}
