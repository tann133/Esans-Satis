import { Button } from "@/components/ui/Button";

export default function FamilyNotFound() {
  return (
    <div className="site-container section-y flex flex-col items-start gap-6">
      <p className="eyebrow">Koku ailesi bulunamadı</p>
      <h1 className="text-h1">Aradığınız koku ailesi yok</h1>
      <p className="max-w-prose text-body text-fg-secondary">Bütün koku ailelerini nota sözlüğünde bulabilirsiniz.</p>
      <Button href="/notalar#koku-aileleri">Koku ailelerine git</Button>
    </div>
  );
}
