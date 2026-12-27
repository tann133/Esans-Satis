// Yazı gövdesi: blok türlerine göre çizim (okuma modu, layout.md §9 · typography.md §7)

function Timeline({ items }) {
  return (
    <ol className="my-4 flex flex-col border-l border-line">
      {items.map((item) => (
        <li key={item.year} className="relative flex flex-col gap-1 pb-8 pl-6 last:pb-0">
          <span aria-hidden className="absolute top-2 -left-1 size-2 rounded-full bg-primary" />
          <span className="eyebrow text-primary">{item.year}</span>
          <h3 className="text-h3">{item.title}</h3>
          <p className="text-body text-fg-secondary">{item.text}</p>
        </li>
      ))}
    </ol>
  );
}

function Facts({ items }) {
  return (
    <ol className="my-4 grid grid-cols-1 border-t border-l border-line md:grid-cols-2">
      {items.map((item, i) => (
        <li key={item.title} className="flex flex-col gap-3 border-r border-b border-line p-6">
          <div className="flex items-baseline justify-between gap-4">
            <span className="text-h2">{item.figure}</span>
            <span className="data text-small text-fg-secondary">{String(i + 1).padStart(2, "0")}</span>
          </div>
          <h3 className="text-h3">{item.title}</h3>
          <p className="text-body text-fg-secondary">{item.text}</p>
        </li>
      ))}
    </ol>
  );
}

// Tablo: dar ekranda kendi kutusunda yana kayar, sayfa kaymaz (layout.md §10)
function Table({ head, rows, caption }) {
  return (
    <figure className="my-2 flex flex-col gap-2">
      <div className="overflow-x-auto border border-line">
        <table className="w-full min-w-lg border-collapse text-left text-small">
          <thead className="bg-surface-subtle">
            <tr>
              {head.map((h) => <th key={h} scope="col" className="border-b border-line px-4 py-3 font-medium">{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row[0]} className="border-b border-line-subtle last:border-0">
                {row.map((cell, i) => (
                  i === 0
                    ? <th key={i} scope="row" className="px-4 py-3 font-medium">{cell}</th>
                    : <td key={i} className="px-4 py-3 text-fg-secondary">{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {caption && <figcaption className="text-small text-fg-secondary">{caption}</figcaption>}
    </figure>
  );
}

export function ArticleBody({ blocks }) {
  return (
    <div className="flex flex-col gap-6 text-article">
      {blocks.map((b, i) => {
        switch (b.t) {
          case "h2":
            return <h2 key={i} id={b.id} className="scroll-mt-(--sticky-top) pt-6 text-h2">{b.text}</h2>;
          case "quote":
            return (
              <blockquote key={i} className="my-2 border-l border-primary py-1 pl-6">
                <p className="text-h3 font-normal">{b.text}</p>
              </blockquote>
            );
          case "callout":
            return (
              <aside key={i} className="flex flex-col gap-2 bg-primary-soft p-5">
                <p className="text-small font-medium text-primary">{b.title}</p>
                <p className="text-body">{b.text}</p>
              </aside>
            );
          case "timeline":
            return <Timeline key={i} items={b.items} />;
          case "facts":
            return <Facts key={i} items={b.items} />;
          case "table":
            return <Table key={i} head={b.head} rows={b.rows} caption={b.caption} />;
          case "list":
            return (
              <ul key={i} className="flex list-disc flex-col gap-2 pl-6">
                {b.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            );
          default:
            return <p key={i}>{b.text}</p>;
        }
      })}
    </div>
  );
}

// İçindekiler: yazıdaki ara başlıklardan oluşur
export function TableOfContents({ blocks }) {
  const headings = blocks.filter((b) => b.t === "h2");
  if (headings.length < 2) return null;
  return (
    <nav aria-label="İçindekiler" className="flex flex-col gap-3 border border-line p-5 lg:border-0 lg:p-0">
      <p className="eyebrow">İçindekiler</p>
      <ol className="flex flex-col gap-1">
        {headings.map((h, i) => (
          <li key={h.id}>
            <a href={`#${h.id}`} className="flex min-h-9 items-baseline gap-3 text-small transition-colors duration-150 ease-enter hover:text-primary">
              <span className="data text-fg-secondary">{String(i + 1).padStart(2, "0")}</span>
              {h.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
