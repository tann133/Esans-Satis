// ETBİS kayıt rozeti. Görsel ve link ETBİS panelinden alınır (data/site.js → etbis).
// Resmi görsel eklenene kadar sade bir yer tutucu gösterilir; resmi rozet taklit edilmez.
// Görsel, koyu footer üzerinde okunabilsin diye açık bir zemin üzerinde durur.
export function EtbisBadge({ image, href }) {
  const content = image ? (
    // ETBİS görseli dış kaynaktan da gelebildiği için düz <img> kullanılır
    // eslint-disable-next-line @next/next/no-img-element
    <img src={image} alt="ETBİS'e kayıtlıdır" width={64} height={76} className="block h-19 w-auto bg-white" />
  ) : (
    <span className="flex h-19 w-16 flex-col items-center justify-center gap-1 border border-line-inverse text-center">
      <span className="font-mono text-label">ETBİS</span>
      <span className="text-label leading-tight">Kayıtlıdır</span>
    </span>
  );

  if (!href) return <div aria-label="ETBİS'e kayıtlıdır">{content}</div>;

  return (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-label="ETBİS kaydını doğrula (yeni sekmede açılır)" className="block transition-opacity duration-150 ease-enter hover:opacity-80">
      {content}
    </a>
  );
}
