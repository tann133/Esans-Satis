// Katalog sayfalarının başlık bloğu: solda üst etiket + H1, sağda kısa açıklama (layout.md §9)
export function CatalogHeading({ eyebrow, title, text }) {
  return (
    <div className="flex flex-col gap-4 pt-8 pb-10 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
      <div className="flex flex-col gap-2">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="text-h1">{title}</h1>
      </div>
      {text && <p className="max-w-prose text-body text-fg-secondary lg:text-right">{text}</p>}
    </div>
  );
}
