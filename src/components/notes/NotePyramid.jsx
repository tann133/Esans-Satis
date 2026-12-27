import { layers } from "@/data/notes";

// Koku piramidi: üstte uçucu, altta kalıcı notalar. `highlight` verilirse o katman vurgulanır.
// Renkler token'lardan gelir; vurgulanan katman ayrıca yazıyla da belirtilir.
// Tek bir ikizkenar üçgen, aralarında eşit boşlukla üç kata bölünür. Kenarlar her katta aynı eğimde devam eder.
const APEX = { x: 140, y: 8 };
const BASE_Y = 256;
const HALF_BASE = 136;
const GAP = 6;
const halfWidthAt = (y) => ((y - APEX.y) / (BASE_Y - APEX.y)) * HALF_BASE;

const band = (top, bottom) => {
  const t = halfWidthAt(top), b = halfWidthAt(bottom);
  const pts = top === APEX.y
    ? [[APEX.x, top], [APEX.x + b, bottom], [APEX.x - b, bottom]]
    : [[APEX.x - t, top], [APEX.x + t, top], [APEX.x + b, bottom], [APEX.x - b, bottom]];
  return pts.map((p) => p.map((n) => Math.round(n * 10) / 10).join(",")).join(" ");
};

// Katların sınırları (üst katı yazının sığacağı kadar yüksek tutuldu)
const bands = [
  { key: "top", points: band(APEX.y, 100 - GAP / 2), textY: 86 },
  { key: "heart", points: band(100 + GAP / 2, 180 - GAP / 2), textY: 146 },
  { key: "base", points: band(180 + GAP / 2, BASE_Y), textY: 226 },
];

export function NotePyramid({ highlight, compact = false }) {
  return (
    <div className={`grid items-center gap-6 ${compact ? "grid-cols-1" : "grid-cols-1 md:grid-cols-2"}`}>
      <svg viewBox="0 0 280 264" className="mx-auto w-full max-w-72" role="img" aria-label="Koku piramidi: üst, kalp ve alt notalar">
        {bands.map((b) => {
          const active = highlight === b.key;
          return (
            <g key={b.key}>
              <polygon
                points={b.points}
                strokeLinejoin="miter"
                fill={active ? "var(--color-primary)" : "var(--color-surface-subtle)"}
                stroke={active ? "var(--color-primary)" : "var(--color-line-strong)"}
              />
              <text x="140" y={b.textY} textAnchor="middle" fontSize="12" fill={active ? "var(--color-on-primary)" : "var(--color-fg-secondary)"}>
                {layers[b.key].plural}
              </text>
            </g>
          );
        })}
      </svg>

      {!compact && (
        <ol className="flex flex-col">
          {bands.map((b) => {
            const l = layers[b.key];
            const active = highlight === b.key;
            return (
              <li key={b.key} className={`flex flex-col gap-1 border-t border-line py-4 ${active ? "text-primary" : ""}`}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-h3">{l.plural}{active && <span className="sr-only"> (bu nota)</span>}</h3>
                  <span className="data text-small text-fg-secondary">{l.duration}</span>
                </div>
                <p className="text-small text-fg-secondary">{l.text}</p>
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}
