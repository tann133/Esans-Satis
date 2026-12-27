"use client";
import { useMemo, useState } from "react";
import { X } from "lucide-react";
import { calculateBlend } from "@/lib/blend";
import { alcoholOptions, alcoholFor, DEFAULT_ALCOHOL, additiveOptions, WATER_KEY, MAX_ESSENCES, MAX_ADDITIVES } from "@/data/blend";
import { formatAmount, formatPercentPrecise, formatDensity } from "@/lib/format";
import { StickyIfFits } from "@/components/ui/StickyIfFits";
import { NumberField } from "./NumberField";
import { EssencePicker } from "./EssencePicker";
import { BlendBottle, fillFor } from "./BlendBottle";

const choice = "flex min-h-11 items-center justify-center border border-line px-3 text-small text-fg transition-colors duration-150 ease-enter hover:bg-surface-subtle aria-pressed:border-primary aria-pressed:bg-primary-soft aria-pressed:text-primary";
const removeButton = "flex size-11 shrink-0 items-center justify-center text-fg-secondary transition-colors duration-150 ease-enter hover:text-fg";

function Step({ number, title, text, children }) {
  return (
    <section className="flex flex-col gap-5 border-t border-line pt-8">
      <div className="flex flex-col gap-1">
        <h2 className="flex items-baseline gap-3 text-h3">
          <span className="data text-small text-fg-secondary">{number}</span>
          {title}
        </h2>
        {text && <p className="text-small text-fg-secondary">{text}</p>}
      </div>
      {children}
    </section>
  );
}

// Anahtar esansın slug'ıdır: sunucu ve tarayıcıda aynı kalır (sayaç kullanılırsa hidrasyon uyuşmazlığı olur).
// Aynı esans iki kez eklenemediği için benzersizdir.
const fromCatalog = (e, percent) => ({
  key: e.slug,
  slug: e.slug,
  name: e.name,
  detail: `${e.equivalent} · ${e.code}`,
  density: e.density,
  ifraMax: e.ifraMax,
  percent,
});

export function BlendCalculator({ essences: catalog, initialSlug }) {
  const initial = catalog.find((e) => e.slug === initialSlug);
  const [volume, setVolume] = useState(50);
  // Hesap neye göre: hedef hacim ya da eldeki esans miktarı
  const [basisType, setBasisType] = useState("volume");
  const [baseGrams, setBaseGrams] = useState(10);
  const [alcoholValue, setAlcoholValue] = useState(DEFAULT_ALCOHOL);
  const [alcoholManual, setAlcoholManual] = useState(false);
  // Örnek başlangıç: adresle esans gelmediyse katalogdan iki esans hazır seçili gelir (toplam %18)
  const [essences, setEssences] = useState(() =>
    initial ? [fromCatalog(initial, 18)] : catalog.slice(0, 2).map((e, i) => fromCatalog(e, i === 0 ? 12 : 6)),
  );
  const [additives, setAdditives] = useState([]);

  const alcohol = useMemo(() => alcoholFor(alcoholValue), [alcoholValue]);
  const result = useMemo(
    () => calculateBlend({
      basis: basisType === "volume"
        ? { type: "volume", volume }
        : { type: "essence", grams: baseGrams },
      alcohol,
      essences,
      // Saf su ek hammaddeler arasında seçilir; hesapta ayrı bileşen olarak en sona tartılır
      additives: additives.filter((a) => a.key !== WATER_KEY),
      waterPercent: additives.find((a) => a.key === WATER_KEY)?.percent ?? 0,
    }),
    [basisType, volume, baseGrams, alcohol, essences, additives],
  );

  const updateEssence = (key, changes) => setEssences((list) => list.map((e) => (e.key === key ? { ...e, ...changes } : e)));
  const addEssence = (e) => setEssences((list) => [...list, fromCatalog(e, list.length ? 0 : 18)]);

  const toggleAdditive = (option) => {
    setAdditives((list) =>
      list.some((a) => a.key === option.value)
        ? list.filter((a) => a.key !== option.value)
        : list.length >= MAX_ADDITIVES
          ? list
          : [...list, { key: option.value, name: option.label, density: option.density, suggestedMax: option.suggestedMax, percent: option.value === "p20" ? 3 : 5 }],
    );
  };

  const fills = result.ok ? fillFor(result.rows) : [];

  return (
    <div className="grid grid-cols-4 gap-x-4 gap-y-12 md:grid-cols-8 md:gap-x-6 lg:grid-cols-12">
      <div className="col-span-4 flex flex-col gap-10 md:col-span-8 lg:col-span-7">
        {/* 01 Hacim */}
        <Step number="01" title="Ne kadar parfüm yapacaksınız?">
          <div className="grid grid-cols-2 gap-2" role="group" aria-label="Hesap yöntemi">
            <button type="button" aria-pressed={basisType === "volume"} onClick={() => setBasisType("volume")} className={`${choice} h-16 flex-col gap-1`}>
              <span className="text-small">İstediğim kadar</span>
              <span className="text-label text-fg-secondary">Hedef hacme göre</span>
            </button>
            <button type="button" aria-pressed={basisType === "essence"} onClick={() => setBasisType("essence")} className={`${choice} h-16 flex-col gap-1`}>
              <span className="text-small">Elimdeki esans kadar</span>
              <span className="text-label text-fg-secondary">Esans miktarına göre</span>
            </button>
          </div>

          {basisType === "volume" ? (
            <div className="flex flex-wrap items-end gap-3">
              <NumberField id="volume" label="Hedef hacim" value={volume} onChange={setVolume} unit="ml" min={0} max={10000} compact labelHidden />
              {[5, 10, 30, 50, 100].map((v) => (
                <button key={v} type="button" aria-pressed={volume === v} onClick={() => setVolume(v)} className={`${choice} data h-12 w-20`}>
                  {v} ml
                </button>
              ))}
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              <div className="flex flex-wrap items-end gap-3">
                <NumberField id="base-grams" label={essences.length > 1 ? "Elimdeki esans (toplam)" : "Elimdeki esans"} value={baseGrams} onChange={setBaseGrams} unit="gr" min={0} max={10000} compact labelHidden />
                {[25, 50, 100, 250].map((g) => (
                  <button key={g} type="button" aria-pressed={baseGrams === g} onClick={() => setBaseGrams(g)} className={`${choice} data h-12 w-20`}>
                    {g} gr
                  </button>
                ))}
              </div>
            </div>
          )}
        </Step>

        {/* 02 Esanslar */}
        <Step
          number="02"
          title="Esanslar"
          text={`En fazla ${MAX_ESSENCES} esans ekleyerek kendi karışımınızı oluşturabilirsiniz. Yoğunluk ve IFRA sınırı esansın belgesinden gelir; oran IFRA sınırını geçerse uyarı verilir.`}
        >
          {essences.length < MAX_ESSENCES ? (
            <EssencePicker essences={catalog} excluded={essences.map((e) => e.slug)} onPick={addEssence} />
          ) : (
            <p className="text-small text-fg-secondary">En fazla {MAX_ESSENCES} esans eklenebilir.</p>
          )}
          {essences.length > 0 && (
            <ul className="flex flex-col border-t border-line">
              {essences.map((e) => {
                const overLimit = e.ifraMax != null && e.percent > e.ifraMax;
                return (
                  <li key={e.key} className="flex flex-col gap-4 border-b border-line py-4">
                    <div className="flex items-start gap-3">
                      <div className="flex min-w-0 flex-1 flex-col gap-1">
                        <span className="text-body font-medium">{e.name}</span>
                        <span className="text-small text-fg-secondary">{e.detail}</span>
                      </div>
                      <button type="button" onClick={() => setEssences((list) => list.filter((x) => x.key !== e.key))} aria-label={`${e.name} esansını çıkar`} className={removeButton}>
                        <X size={18} strokeWidth={1.5} />
                      </button>
                    </div>
                    <div className="grid grid-cols-3 gap-3">
                      <NumberField
                        id={`essence-percent-${e.key}`}
                        label="Oran"
                        value={e.percent}
                        onChange={(v) => updateEssence(e.key, { percent: v })}
                        unit="%"
                        max={100}
                        error={overLimit ? "IFRA sınırı aşıldı" : undefined}
                      />
                      {/* Yoğunluk esansın teknik föyünden gelir; kullanıcı değiştiremez */}
                      <div className="flex flex-col gap-2">
                        <span className="text-small font-medium">Yoğunluk</span>
                        <span className="data flex h-12 items-center text-body">{formatDensity(e.density)}</span>
                      </div>
                      {/* IFRA sınırı esansın belgesinden gelir; kullanıcı değiştiremez */}
                      <div className="flex flex-col gap-2">
                        <span className="text-small font-medium">IFRA en çok</span>
                        <span className={`data flex h-12 items-center text-body ${overLimit ? "text-danger" : "text-fg"}`}>
                          {e.ifraMax != null ? formatPercentPrecise(e.ifraMax) : "—"}
                        </span>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}

        </Step>

        {/* 03 Alkol */}
        <Step number="03" title="Alkol derecesi" text="Alkol, esans, su ve ek hammaddelerden kalan payı tamamlar.">
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3" role="group" aria-label="Alkol derecesi">
            {alcoholOptions.map((a) => (
              <button
                key={a.value}
                type="button"
                aria-pressed={!alcoholManual && a.value === alcoholValue}
                onClick={() => { setAlcoholManual(false); setAlcoholValue(a.value); }}
                className={`${choice} h-16 flex-col gap-1`}
              >
                <span className="data text-data">{a.value}°</span>
                <span className="text-label text-fg-secondary">{a.note ?? formatDensity(a.density)}</span>
              </button>
            ))}
            <button type="button" aria-pressed={alcoholManual} onClick={() => setAlcoholManual(true)} className={`${choice} h-16 flex-col gap-1`}>
              <span className="text-small">Diğer</span>
              <span className="text-label text-fg-secondary">Elle gir</span>
            </button>
          </div>
          {/* Elle girilen derecenin yoğunluğu ve etanol oranı tablodan ara değerle bulunur */}
          {alcoholManual && (
            <div className="flex flex-wrap items-end gap-4">
              <NumberField id="alcohol-degree" label="Alkol derecesi" value={alcoholValue} onChange={setAlcoholValue} unit="°" min={0} max={100} compact />
              <p className="data flex h-12 items-center text-small text-fg-secondary">{formatDensity(alcohol.density)}</p>
            </div>
          )}
        </Step>

        {/* 04 Ek hammaddeler (saf su dahil) */}
        <Step number="04" title="Ek hammaddeler" text="İsteğe bağlı. Seçtiğiniz hammaddelerin oranını girin.">
          <div className="flex flex-wrap gap-2">
            {additiveOptions.map((o) => (
              <button key={o.value} type="button" aria-pressed={additives.some((a) => a.key === o.value)} onClick={() => toggleAdditive(o)} className={choice}>
                {o.label}
              </button>
            ))}
          </div>
          {additives.length > 0 && (
            <ul className="flex flex-col border-t border-line">
              {additives.map((a) => {
                const option = additiveOptions.find((o) => o.value === a.key);
                return (
                  <li key={a.key} className="flex items-end gap-3 border-b border-line py-4">
                    <div className="flex min-w-0 flex-1 flex-col gap-1 self-center">
                      <span className="text-body font-medium">{a.name}</span>
                      <span className="text-small text-fg-secondary">
                        <span className="data">{formatDensity(a.density)}</span>
                      </span>
                    </div>
                    <NumberField
                      id={`additive-${a.key}`}
                      label={`${a.name} oranı`}
                      labelHidden
                      value={a.percent}
                      onChange={(v) => setAdditives((list) => list.map((x) => (x.key === a.key ? { ...x, percent: v } : x)))}
                      unit="%"
                      max={100}
                      compact
                      error={a.suggestedMax != null && a.percent > a.suggestedMax ? `En çok %${a.suggestedMax} önerilir` : undefined}
                    />
                    <button type="button" onClick={() => toggleAdditive(option)} aria-label={`${a.name} çıkar`} className={removeButton}>
                      <X size={18} strokeWidth={1.5} />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </Step>

      </div>

      {/* Sonuç: şişe, özet ve altında tartım listesi */}
      <aside aria-label="Sonuç" className="col-span-4 md:col-span-8 lg:col-span-5">
        <StickyIfFits className="flex flex-col gap-10">
          <div className="flex flex-col gap-6 border border-line p-6">
            {result.ok ? (
              <>
                <BlendBottle rows={result.rows} volume={result.totals.volume} />
                <dl className="grid grid-cols-2 gap-4 border-t border-line pt-4">
                  {[
                    // Şişenin altındaki liste oranları gösterir; burada miktarlar
                    ["Toplam kütle", formatAmount(result.totals.mass, "gr")],
                    ["Toplam hacim", formatAmount(result.totals.volume, "ml")],
                    ["Esans", formatAmount((result.totals.essencePercent / 100) * result.totals.mass, "gr")],
                    ["Alkol", formatAmount(result.totals.alcoholMass, "gr")],
                    ["Saf su", formatAmount(result.totals.waterMass, "gr")],
                    ["Karışım yoğunluğu", formatDensity(result.totals.density)],
                  ].map(([label, value]) => (
                    <div key={label} className="flex flex-col gap-1">
                      <dt className="text-small text-fg-secondary">{label}</dt>
                      <dd className="data text-data">{value}</dd>
                    </div>
                  ))}
                </dl>
              </>
            ) : (
              <div className="flex flex-col gap-2 py-8">
                <p className="text-body">Karışımı hesaplamak için</p>
                <ul className="flex flex-col gap-1 text-small text-fg-secondary">
                  {result.errors.map((e) => <li key={e}>{e}</li>)}
                </ul>
              </div>
            )}

            {result.warnings.length > 0 && (
              <ul className="flex flex-col gap-2" aria-live="polite">
                {result.warnings.map((w) => (
                  <li key={w.text} className={`p-3 text-small ${w.level === "danger" ? "bg-danger-bg text-danger" : "bg-warning-bg text-warning"}`}>
                    {w.level === "danger" ? "IFRA: " : "Uyarı: "}{w.text}
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Tartım listesi */}
          {result.ok && (
            <section className="flex flex-col gap-5" aria-labelledby="weigh-title">
              <div className="flex flex-col gap-1">
                <h2 id="weigh-title" className="text-h3">Tartım listesi</h2>
                <p className="text-small text-fg-secondary">
                  Maddeleri bu sırayla tartın.
                </p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-sm border-t border-line text-left text-small">
                  <thead>
                    <tr className="border-b border-line text-fg-secondary">
                      <th scope="col" className="py-3 pr-4 font-normal">Madde</th>
                      <th scope="col" className="py-3 pr-4 text-right font-normal">Oran</th>
                      <th scope="col" className="py-3 pr-4 text-right font-normal">Kütle</th>
                      <th scope="col" className="py-3 text-right font-normal">Hacim</th>
                    </tr>
                  </thead>
                  <tbody>
                    {result.rows.map((r, i) => (
                      <tr key={r.id} className="border-b border-line-subtle">
                        <th scope="row" className="py-3 pr-4 font-normal">
                          <span className="flex items-center gap-3">
                            <span className="size-3 shrink-0 border border-line-strong" style={{ background: fills[i] }} aria-hidden />
                            {r.name}
                          </span>
                        </th>
                        <td className="data py-3 pr-4 text-right">{formatPercentPrecise(r.percent, 2)}</td>
                        <td className="data py-3 pr-4 text-right">{formatAmount(r.mass, "gr")}</td>
                        <td className="data py-3 text-right text-fg-secondary">{formatAmount(r.volume, "ml")}</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr>
                      <th scope="row" className="py-3 pr-4 font-medium">Toplam</th>
                      <td className="data py-3 pr-4 text-right">%100</td>
                      <td className="data py-3 pr-4 text-right font-medium">{formatAmount(result.totals.mass, "gr")}</td>
                      <td className="data py-3 text-right text-fg-secondary">{formatAmount(result.totals.volume, "ml")}</td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </section>
          )}
        </StickyIfFits>
      </aside>
    </div>
  );
}

