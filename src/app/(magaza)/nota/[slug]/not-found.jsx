import { Button } from "@/components/ui/Button";

export default function NoteNotFound() {
  return (
    <div className="site-container section-y flex flex-col items-start gap-6">
      <p className="eyebrow">Nota bulunamadı</p>
      <h1 className="text-h1">Aradığınız nota sözlükte yok</h1>
      <p className="max-w-prose text-body text-fg-secondary">Link eski olabilir. Bütün notaları nota sözlüğünde bulabilirsiniz.</p>
      <Button href="/notalar">Nota sözlüğüne git</Button>
    </div>
  );
}
