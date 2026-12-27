"use client";
import { Dialog } from "@base-ui/react/dialog";
import { X } from "lucide-react";

const sides = {
  left: "left-0 data-[starting-style]:-translate-x-full data-[ending-style]:-translate-x-full",
  right: "right-0 data-[starting-style]:translate-x-full data-[ending-style]:translate-x-full",
};

// Çekmece: kenardan kayarak gelir (motion.md §4), gölgesiz, arkasında karartma; z-index 60 (layout.md §6)
// `width`: çekmece genişliği (varsayılan: ekran kadar, en fazla 384 px)
// `headerAction`: başlık satırında kapatma düğmesinin soluna eklenen öğe (ör. tema düğmesi)
export function Sheet({ open, onOpenChange, side = "left", title, children, footer, width = "w-full max-w-sm", headerAction }) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-60 bg-overlay transition-opacity duration-250 ease-enter data-[starting-style]:opacity-0 data-[ending-style]:opacity-0 data-[ending-style]:duration-175 data-[ending-style]:ease-exit" />
        <Dialog.Popup
          className={`fixed inset-y-0 z-60 flex ${width} flex-col bg-surface-raised text-fg transition-transform duration-300 ease-enter data-[ending-style]:duration-200 data-[ending-style]:ease-exit ${sides[side]}`}
        >
          <div className="flex h-(--header-h) shrink-0 items-center justify-between border-b border-line pr-2 pl-5">
            <Dialog.Title className="text-h3">{title}</Dialog.Title>
            <div className="flex items-center">
            {headerAction}
            <Dialog.Close aria-label="Kapat" className="flex size-11 items-center justify-center transition-colors duration-150 ease-enter hover:bg-surface-subtle">
              <X size={20} strokeWidth={1.5} />
            </Dialog.Close>
            </div>
          </div>
          <div className="flex-1 overflow-y-auto">{children}</div>
          {footer && <div className="shrink-0 border-t border-line p-5 pb-[max(20px,env(safe-area-inset-bottom))]">{footer}</div>}
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
