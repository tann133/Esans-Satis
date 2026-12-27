// Karışım hesabı — bütün oranlar kütlece (%).
//
// Girdi: hedef hacim (ml), alkol (yoğunluk ve kütlece etanol oranı), esanslar ve ek hammaddeler
// (her biri yoğunluk ve kütlece %), saf su (kütlece %). Alkol, 100'den kalan paydır.
//
// 1) Karışımın yoğunluğu: 1 / ρ = Σ (wᵢ / ρᵢ)
// 2) Toplam kütle: hacme göre M = V × ρ; eldeki esans miktarına göre M = toplam esans gramı / toplam esans oranı
// 3) Her madde: mᵢ = wᵢ × M, hacmi vᵢ = mᵢ / ρᵢ
//
// Not: Alkol ve su karışınca hacim bir miktar azalır (yaklaşık %2–3). Hesap bu daralmayı yok sayar;
// sonuç kütlece kesindir, hacimce yaklaşıktır.

import { WATER_DENSITY } from "@/data/blend";

const sum = (list, pick) => list.reduce((s, x) => s + pick(x), 0);

// `basis`: { type: "volume", volume } — hedef hacme göre
//          { type: "essence", grams } — eldeki esans miktarına göre (birden çok esansta toplam miktar)
export function calculateBlend({ basis, alcohol, essences, additives, waterPercent }) {
  const errors = [];
  const warnings = [];

  const essencePercent = sum(essences, (e) => e.percent);
  const additivePercent = sum(additives, (a) => a.percent);
  const alcoholPercent = 100 - essencePercent - additivePercent - waterPercent;

  if (basis.type === "volume" && !(basis.volume > 0)) errors.push("Hedef hacmi girin.");
  if (basis.type === "essence") {
    if (!(basis.grams > 0)) errors.push("Elinizdeki esans miktarını girin.");
    else if (essences.length > 0 && !(essencePercent > 0)) errors.push("Esans oranını girin.");
  }
  if (essences.length === 0) errors.push("En az bir esans seçin.");
  if (alcoholPercent < 0) errors.push("Esans, su ve ek hammaddelerin toplamı %100'ü geçiyor.");

  // Bileşenler: tartım sırasına göre (esans → ek hammaddeler → alkol → su)
  const parts = [
    ...essences.map((e) => ({ id: `esans-${e.key}`, kind: "essence", name: e.name, detail: e.detail, density: e.density, percent: e.percent, ifraMax: e.ifraMax })),
    ...additives.map((a) => ({ id: `ek-${a.key}`, kind: "additive", name: a.name, density: a.density, percent: a.percent, suggestedMax: a.suggestedMax })),
    { id: "alkol", kind: "alcohol", name: `Etil alkol ${fmt(alcohol.value)}°`, density: alcohol.density, percent: Math.max(0, alcoholPercent) },
    { id: "su", kind: "water", name: "Saf su", density: WATER_DENSITY, percent: waterPercent },
  ].filter((p) => p.percent > 0 || p.kind === "essence");

  if (errors.length) return { ok: false, errors, warnings, parts: [] };

  const inverseDensity = sum(parts, (p) => p.percent / 100 / p.density);
  const mixDensity = 1 / inverseDensity;
  const totalMass = basis.type === "volume"
    ? basis.volume * mixDensity
    : basis.grams / (essencePercent / 100);

  const rows = parts.map((p) => {
    const mass = (p.percent / 100) * totalMass;
    return { ...p, mass, volume: mass / p.density };
  });

  const alcoholMass = rows.find((r) => r.kind === "alcohol")?.mass ?? 0;
  const waterMass = rows.find((r) => r.kind === "water")?.mass ?? 0;
  // Yalnızca çözünme uyarısı için kullanılır; kullanıcıya gösterilmez
  const ethanolShare = (alcoholMass * alcohol.ethanolMass) / totalMass;

  // Uyarılar
  for (const e of rows.filter((r) => r.kind === "essence")) {
    if (e.ifraMax != null && e.percent > e.ifraMax) {
      warnings.push({ level: "danger", text: `${e.name}: %${fmt(e.percent)} kullanılıyor, IFRA sınırı %${fmt(e.ifraMax)}.` });
    }
  }
  for (const a of rows.filter((r) => r.kind === "additive")) {
    if (a.suggestedMax != null && a.percent > a.suggestedMax) {
      warnings.push({ level: "warning", text: `${a.name}: önerilen en yüksek oran %${fmt(a.suggestedMax)}.` });
    }
  }
  if (ethanolShare < 0.5 && essencePercent > 0) {
    warnings.push({ level: "warning", text: "Alkol oranı düşük; esans tam çözünmeyebilir. Su oranını azaltın veya daha yüksek dereceli alkol seçin." });
  }

  return {
    ok: true,
    errors,
    warnings,
    rows,
    totals: {
      mass: totalMass,
      volume: sum(rows, (r) => r.volume),
      density: mixDensity,
      essencePercent,
      alcoholMass,
      waterMass,
    },
  };
}

const fmt = (v) => new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 2 }).format(v);
