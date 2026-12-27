import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { company, contact } from "@/data/site";

// Yasal metin sayfası (okuma modu). Bölüm: { title, body?, list?, table?: { head, rows }, after? }
export function LegalPage({ title, updated, intro, sections }) {
  return (
    <div className="site-container">
      <Breadcrumb items={[{ label: "Ana sayfa", href: "/" }, { label: title }]} />
      <article className="mx-auto flex max-w-prose flex-col gap-12 pb-24 pt-10">
        <header className="flex flex-col gap-3">
          <p className="eyebrow">Yasal</p>
          <h1 className="text-h1">{title}</h1>
          <p className="text-small text-fg-muted">Son güncelleme: {updated}</p>
        </header>

        <div className="flex flex-col gap-10 text-article">
          {intro && <p>{intro}</p>}
          {sections.map((s) => (
            <section key={s.title} className="flex flex-col gap-4">
              <h2 className="text-h2">{s.title}</h2>
              {s.body?.map((p) => <p key={p}>{p}</p>)}
              {s.list && (
                <ul className="flex list-disc flex-col gap-2 pl-6">
                  {s.list.map((li) => <li key={li}>{li}</li>)}
                </ul>
              )}
              {s.table && (
                <div className="overflow-x-auto border border-line">
                  <table className="w-full text-left text-small">
                    <thead className="bg-surface-subtle">
                      <tr>{s.table.head.map((h) => <th key={h} className="px-4 py-3 font-medium">{h}</th>)}</tr>
                    </thead>
                    <tbody>
                      {s.table.rows.map((row) => (
                        <tr key={row[0]} className="border-t border-line-subtle align-top">
                          {row.map((cell, i) => <td key={i} className="px-4 py-3">{cell}</td>)}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              {s.after && <p>{s.after}</p>}
            </section>
          ))}

          <section className="flex flex-col gap-4">
            <h2 className="text-h2">İletişim</h2>
            <dl className="grid grid-cols-1 gap-x-6 gap-y-2 text-body md:grid-cols-4">
              <dt className="text-fg-secondary">Unvan</dt><dd className="md:col-span-3">{company.name}</dd>
              <dt className="text-fg-secondary">MERSİS</dt><dd className="data md:col-span-3">{company.mersis}</dd>
              <dt className="text-fg-secondary">Adres</dt><dd className="md:col-span-3">{company.address}</dd>
              <dt className="text-fg-secondary">KEP</dt><dd className="md:col-span-3">{company.kep}</dd>
              <dt className="text-fg-secondary">E-posta</dt><dd className="md:col-span-3">{contact.email}</dd>
              <dt className="text-fg-secondary">Telefon</dt><dd className="data md:col-span-3">{contact.phone}</dd>
            </dl>
          </section>
        </div>
      </article>
    </div>
  );
}
