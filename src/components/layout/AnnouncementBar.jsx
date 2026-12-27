// Duyuru barı: en üstte, tek mesaj, link ve kapatma düğmesi yok. Duyuru yoksa hiç görünmez.
// Metin en fazla iki satır; daha uzunsa sonu "…" ile kesilir (tam metin title niteliğinde).
export function AnnouncementBar({ announcement }) {
  if (!announcement) return null;

  return (
    <div className="border-b border-line bg-primary-soft">
      <div className="site-container py-2">
        <p className="line-clamp-2 text-center text-small text-fg" title={announcement.text}>{announcement.text}</p>
      </div>
    </div>
  );
}
