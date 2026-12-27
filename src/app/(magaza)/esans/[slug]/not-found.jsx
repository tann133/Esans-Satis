import { Button } from "@/components/ui/Button";

export default function ProductNotFound() {
  return (
    <div className="site-container section-y flex flex-col items-start gap-6">
      <p className="eyebrow">Esans bulunamadı</p>
      <h1 className="text-h1">Aradığınız esans artık katalogda değil</h1>
      <p className="max-w-prose text-body text-fg-secondary">
        Link eski olabilir veya esans katalogdan kaldırılmış olabilir. Benzer bir esans bulmak için kataloğa göz atın.
      </p>
      <div className="flex flex-col gap-3 sm:flex-row">
        <Button href="/esanslar/parfum">Esanslara git</Button>
        <Button href="/#esans-talebi" variant="secondary">Muadil talep et</Button>
      </div>
    </div>
  );
}
