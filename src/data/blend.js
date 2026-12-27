// Karışım hesaplayıcı sabitleri. Yoğunluklar g/ml, 20 °C.

// Etil alkol–su karışımları (OIML tablosu, 20 °C): hacimce derece → yoğunluk (g/ml) ve kütlece etanol oranı
const ALCOHOL_TABLE = [
  [0, 0.9982, 0], [10, 0.98476, 0.0801], [20, 0.97359, 0.1621], [30, 0.96168, 0.2461],
  [40, 0.94805, 0.333], [50, 0.93138, 0.4243], [60, 0.9109, 0.5209], [70, 0.88556, 0.6239],
  [75, 0.87249, 0.678], [80, 0.85981, 0.7348], [85, 0.84516, 0.7918], [90, 0.82918, 0.8568],
  [95, 0.81138, 0.9241], [96, 0.80742, 0.9384], [97, 0.80332, 0.9528], [98, 0.799, 0.968],
  [99, 0.79434, 0.9839], [100, 0.78927, 1],
];

// Herhangi bir derece için tablodan doğrusal ara değer
export function alcoholFor(degree) {
  const d = Math.min(100, Math.max(0, degree));
  const i = ALCOHOL_TABLE.findIndex(([v]) => v >= d);
  const [v1, rho1, w1] = ALCOHOL_TABLE[Math.max(0, i - 1)];
  const [v2, rho2, w2] = ALCOHOL_TABLE[i];
  const t = v2 === v1 ? 0 : (d - v1) / (v2 - v1);
  return { value: d, density: rho1 + (rho2 - rho1) * t, ethanolMass: w1 + (w2 - w1) * t };
}

// Hazır seçenekler
export const alcoholOptions = [
  { value: 96, note: "Parfüm alkolü" },
  { value: 95 },
  { value: 90 },
  { value: 85 },
  { value: 80, note: "Kolonya alkolü" },
].map((o) => ({ ...alcoholFor(o.value), note: o.note }));

export const DEFAULT_ALCOHOL = 96;

export const WATER_DENSITY = 1;

// Ek hammaddeler: önerilen en yüksek oran (kütlece %) yalnızca bilgi ve uyarı içindir
export const WATER_KEY = "su";

export const additiveOptions = [
  { value: WATER_KEY, label: "Saf su", density: WATER_DENSITY, suggestedMax: null },
  { value: "dpg", label: "DPG (dipropilen glikol)", density: 1.023, suggestedMax: 10 },
  { value: "ipm", label: "IPM (izopropil miristat)", density: 0.853, suggestedMax: 10 },
  { value: "p20", label: "P20 (polisorbat 20)", density: 1.1, suggestedMax: 5 },
  { value: "tec", label: "TEC (trietil sitrat)", density: 1.137, suggestedMax: 10 },
  { value: "bb", label: "Benzil benzoat", density: 1.118, suggestedMax: 5 },
  { value: "gliserin", label: "Gliserin", density: 1.261, suggestedMax: 3 },
];

export const MAX_ESSENCES = 3;
export const MAX_ADDITIVES = 5;
