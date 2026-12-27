// Katalog durumunun adresle (URL) karşılığı. Sunucu ve tarayıcı aynı fonksiyonları kullanır.
// Örnek: /esanslar/parfum?cinsiyet=erkek,unisex&nota=bergamot&fiyat=500-1500&stokta=1&sirala=fiyat-artan&sayfa=2

export const LIST_KEYS = ["kategori", "cinsiyet", "profil", "nota", "marka", "secki", "kalite", "firma", "mevsim"];

export function parseParams(searchParams = {}, { defaultSort = "onerilen" } = {}) {
  const get = (k) => {
    const v = searchParams[k];
    return Array.isArray(v) ? v[0] : v;
  };
  const state = {};
  for (const key of LIST_KEYS) {
    const v = get(key);
    state[key] = v ? v.split(",").filter(Boolean) : [];
  }
  const [min, max] = (get("fiyat") ?? "").split("-").map((n) => (n ? Number(n) : null));
  state.fiyat = { min: Number.isFinite(min) ? min : null, max: Number.isFinite(max) ? max : null };
  state.stokta = get("stokta") === "1";
  // Metin araması (esans adı, muadil parfüm, kod, firma, nota)
  state.ara = (get("ara") ?? "").trim();
  // Sayfanın varsayılan sıralaması adreste yazılmaz (ör. Yeni çıkanlar sayfası)
  state.varsayilanSira = defaultSort;
  state.sirala = get("sirala") ?? defaultSort;
  state.sayfa = Math.max(1, Number(get("sayfa")) || 1);
  return state;
}

export function toQuery(state) {
  const q = new URLSearchParams();
  for (const key of LIST_KEYS) if (state[key]?.length) q.set(key, state[key].join(","));
  if (state.fiyat?.min != null || state.fiyat?.max != null) q.set("fiyat", `${state.fiyat.min ?? ""}-${state.fiyat.max ?? ""}`);
  if (state.stokta) q.set("stokta", "1");
  if (state.ara) q.set("ara", state.ara);
  if (state.sirala && state.sirala !== (state.varsayilanSira ?? "onerilen")) q.set("sirala", state.sirala);
  if (state.sayfa > 1) q.set("sayfa", String(state.sayfa));
  // Virgüller okunaklı kalsın
  return q.toString().replace(/%2C/g, ",");
}

export function hrefFor(pathname, state) {
  const q = toQuery(state);
  return q ? `${pathname}?${q}` : pathname;
}

// Filtre veya sıralama değişince sayfa başa döner
export function withFilter(state, changes) {
  return { ...state, ...changes, sayfa: 1 };
}

export function toggleValue(state, key, value) {
  const list = state[key].includes(value) ? state[key].filter((v) => v !== value) : [...state[key], value];
  return withFilter(state, { [key]: list });
}

export function emptyState(state) {
  return withFilter(state, {
    ...Object.fromEntries(LIST_KEYS.map((k) => [k, []])),
    fiyat: { min: null, max: null },
    stokta: false,
    ara: "",
  });
}

export function activeFilterCount(state) {
  return LIST_KEYS.reduce((n, k) => n + state[k].length, 0)
    + (state.fiyat.min != null || state.fiyat.max != null ? 1 : 0)
    + (state.stokta ? 1 : 0);
}
