import { formatAmount, formatPercentPrecise } from "@/lib/format";

// Şişe görseli: her bileşen hacmi oranında bir katman. Katmanlar tartım sırasıyla alttan üste dizilir.
// Renkler yalnızca token'lardan gelir ve her katman yanında adıyla yazılır; renk tek başına anlam taşımaz.
export const layerFill = {
  essence: ["var(--color-primary)", "var(--color-primary-active)", "var(--color-primary-hover)"],
  additive: ["var(--color-fg-secondary)", "var(--color-fg-muted)", "var(--color-line-strong)", "var(--color-line)"],
  alcohol: ["var(--color-surface-subtle)"],
  water: ["var(--color-primary-soft)"],
};

export function fillFor(rows) {
  const counters = { essence: 0, additive: 0, alcohol: 0, water: 0 };
  return rows.map((r) => {
    const palette = layerFill[r.kind];
    return palette[counters[r.kind]++ % palette.length];
  });
}

// Tam sayı hacim ondalıksız, değilse tek ondalıkla (ör. 50 ml · 55,6 ml)
const volumeLabel = (v) => formatAmount(v, "ml", Math.abs(v - Math.round(v)) < 0.05 ? 0 : 1);

// Şişe ölçüleri (SVG koordinatları)
const BODY = { x: 40, y: 96, w: 160, h: 224 };
const INNER = { x: BODY.x + 8, y: BODY.y + 8, w: BODY.w - 16, h: BODY.h - 16 };
// Şişe hedef hacmin bir miktar fazlasını alır; sıvı omuzun altında durur
const FILL_RATIO = 0.88;

export function BlendBottle({ rows, volume }) {
  const total = rows.reduce((s, r) => s + r.volume, 0) || 1;
  const fills = fillFor(rows);
  const liquidH = INNER.h * FILL_RATIO;
  const bottom = INNER.y + INNER.h;

  // Her katmanın üst kenarı: altındaki katmanların toplam yüksekliği kadar yukarıda
  const heights = rows.map((r) => (r.volume / total) * liquidH);
  const layers = rows.map((r, i) => {
    const below = heights.slice(0, i + 1).reduce((s, h) => s + h, 0);
    return { ...r, y: bottom - below, h: heights[i], fill: fills[i] };
  });

  return (
    <figure className="flex flex-col items-center gap-4">
      <svg viewBox="0 0 240 340" className="w-full max-w-60" role="img" aria-labelledby="bottle-title">
        <title id="bottle-title">
          {`${volumeLabel(volume)} şişe: ${rows.map((r) => `${r.name} ${formatPercentPrecise(r.percent)}`).join(", ")}`}
        </title>

        {/* Kapak ve boyun */}
        <rect x="92" y="8" width="56" height="44" fill="var(--color-fg)" />
        <rect x="104" y="52" width="32" height="20" fill="var(--color-surface)" stroke="var(--color-line-strong)" />
        <rect x="76" y="72" width="88" height="24" fill="var(--color-surface)" stroke="var(--color-line-strong)" />

        {/* Gövde */}
        <rect x={BODY.x} y={BODY.y} width={BODY.w} height={BODY.h} fill="var(--color-surface)" stroke="var(--color-line-strong)" />

        {/* Sıvı katmanları */}
        {layers.map((l) => (
          <rect key={l.id} x={INNER.x} y={l.y} width={INNER.w} height={Math.max(l.h, 0)} fill={l.fill} />
        ))}
        {/* Katman çizgileri */}
        {layers.slice(1).map((l) => (
          <line key={`line-${l.id}`} x1={INNER.x} x2={INNER.x + INNER.w} y1={l.y + l.h} y2={l.y + l.h} stroke="var(--color-surface)" strokeWidth="1" />
        ))}
        <rect x={INNER.x} y={INNER.y} width={INNER.w} height={INNER.h} fill="none" stroke="var(--color-line)" />

        {/* Hacim etiketi */}
        <text x="120" y="336" textAnchor="middle" className="data" fontSize="12" fill="var(--color-fg-secondary)">
          {volumeLabel(volume)}
        </text>
      </svg>

      <figcaption className="w-full">
        <ul className="flex flex-col gap-2">
          {[...layers].reverse().map((l) => (
            <li key={l.id} className="flex items-center gap-3 text-small">
              <span className="size-3 shrink-0 border border-line-strong" style={{ background: l.fill }} aria-hidden />
              <span className="min-w-0 flex-1 truncate">{l.name}</span>
              <span className="data text-fg-secondary">{formatPercentPrecise(l.percent)}</span>
            </li>
          ))}
        </ul>
      </figcaption>
    </figure>
  );
}
