# Renk kuralları — Esans Satış

Bu dosya sitedeki tüm renkleri ve nerede kullanılacaklarını belirler: ham skalalar, anlamsal token'lar, etiket ve durum renkleri, etkileşim durumları, açık ve koyu tema, kontrast.

Bu dosyada yer almayanlar:
- Metin boyutu, kalınlık, font → `typography.md`
- Çizgi kalınlığı, köşe, gölge, boşluk → `layout.md`
- Bileşenlerin tasarımı → `components.md`

---

## Temel ilke

Sitenin ana renkleri **beyaz ve mürekkep mavisi (#1D3E9E)**. Ara tonlar soğuk, hafif maviye çalan grilerdir. Renk az kullanılır ve her zaman bir işi vardır: bir şeyi vurgulamak veya bir durumu bildirmek.

Kabaca dağılım: **%85 beyaz ve gri, %10 koyu metin, %5 mavi.** Mavi az kullanıldıkça değerli görünür.

Kural öncelik sırası: bileşenler yalnızca **anlamsal token** kullanır (`bg-surface`, `text-fg`, `bg-primary`). Ham skala (`brand-700`, `gray-600`) bileşende kullanılmaz; yalnızca token tanımında kullanılır. Gereken renk token'larda yoksa yeni renk üretilmez, önce sorulur.

---

## 1. Ham skalalar

Bunlar token'ların kaynağıdır. Bileşen kodunda doğrudan kullanılmaz.

**Marka — mürekkep mavisi**

| 50 | 100 | 200 | 300 | 400 | 500 | 600 | **700** | 800 | 900 | 950 |
|---|---|---|---|---|---|---|---|---|---|---|
| #F2F5FD | #E6ECFA | #C9D5F3 | #97ACE3 | #6886D4 | #3F62C4 | #2C4DB0 | **#1D3E9E** | #16307D | #0F2260 | #0A1640 |

**Gri — soğuk (açık tema)**

| 50 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900 |
|---|---|---|---|---|---|---|---|---|---|
| #F6F7F9 | #ECEEF1 | #DDE1E6 | #C5CBD3 | #9AA2AD | #6E7682 | #4E5561 | #363C46 | #22262E | #101828 |

**Mürekkep — koyu tema nötrleri**

| 50 | 200 | 400 | 600 | 700 | 800 | 850 | 900 | 950 |
|---|---|---|---|---|---|---|---|---|
| #E8ECF2 | #A9B2C1 | #7F8A9C | #344055 | #232B3A | #1A2130 | #161D2C | #121826 | #0C1018 |

Koyu temanın zemini saf siyah değil, maviye çalan çok koyu bir tondur (#0C1018). Metni saf beyaz değil, hafif soğuk bir beyazdır (#E8ECF2).

**Durum renkleri** (bilerek soluk tutulmuştur)

| Durum | Açık · metin | Açık · zemin | Koyu · metin | Koyu · zemin |
|---|---|---|---|---|
| Başarılı | #2F6B4F | #E8F1EC | #7DC4A0 | #12261D |
| Uyarı | #8A5F17 | #F6EEDF | #E0B36A | #2A2111 |
| Hata | #A33A3A | #F6E7E7 | #F08A8A | #2D1517 |

---

## 2. Anlamsal token'lar

Bileşenler yalnızca bunları kullanır. Her token'ın açık ve koyu temada bir değeri vardır; tema değişince bileşen kodu değişmez.

| Token | Tailwind | Açık | Koyu | Kullanım |
|---|---|---|---|---|
| `surface` | `bg-surface` | Beyaz | Mürekkep 950 | Sayfanın ana zemini, kartlar |
| `surface-subtle` | `bg-surface-subtle` | Gri 50 | Mürekkep 900 | Filtre paneli, sepet özeti, güven bandı, hover |
| `surface-raised` | `bg-surface-raised` | Beyaz | Mürekkep 850 | Açılır katman, modal, çekmece |
| `fg` | `text-fg` | Gri 900 | Mürekkep 50 | Ana metin, başlıklar |
| `fg-secondary` | `text-fg-secondary` | Gri 600 | Mürekkep 200 | Yardımcı metin, muadil bilgisi, etiketler |
| `fg-muted` | `text-fg-muted` | Gri 500 | Mürekkep 400 | Placeholder, tarih, eski fiyat |
| `line` | `border-line` | Gri 200 | Mürekkep 700 | Kart ve bölüm çizgileri |
| `line-subtle` | `border-line-subtle` | Gri 100 | Mürekkep 800 | Kart içi satır ayırıcılar |
| `line-strong` | `border-line-strong` | Gri 300 | Mürekkep 600 | Input kenarlığı |
| `primary` | `bg-primary` / `text-primary` | Mavi 700 | Mavi 300 | Ana buton, link, logo, aktif durum |
| `primary-hover` | `bg-primary-hover` | Mavi 800 | Mavi 200 | Ana butonun üzerine gelince |
| `primary-active` | `bg-primary-active` | Mavi 900 | Mavi 400 | Ana buton basılıyken |
| `on-primary` | `text-on-primary` | Beyaz | Mavi 950 | Ana buton yazısı |
| `primary-soft` | `bg-primary-soft` | Mavi 50 | #141F3D | Seçili filtre, seçili gramaj, seçili satır zemini |
| `focus` | `outline-focus` | Mavi 500 | Mavi 400 | Klavye odak halkası |
| `success` / `success-bg` | `text-success` / `bg-success-bg` | tablo 1 | tablo 1 | Başarı mesajı |
| `warning` / `warning-bg` | `text-warning` / `bg-warning-bg` | tablo 1 | tablo 1 | Uyarı mesajı |
| `danger` / `danger-bg` | `text-danger` / `bg-danger-bg` | tablo 1 | tablo 1 | Hata mesajı, indirim |
| `overlay` | `bg-overlay` | Gri 900 · %40 | Siyah · %60 | Modal ve çekmece arkası |
| `skeleton` | `bg-skeleton` | Gri 100 | Mürekkep 800 | Yükleniyor blokları |
| `placeholder` | `bg-placeholder` | Gri 100 | Mürekkep 800 | Görseli olmayan ürün ve nota |

**Ters zemin** (koyu footer ve ileride gerekirse koyu bantlar)

| Token | Açık ve koyu tema | Kullanım |
|---|---|---|
| `surface-inverse` | Mavi 900 | Footer zemini |
| `fg-inverse` | Beyaz | Footer metni ve linkleri |
| `fg-inverse-muted` | Mavi 200 | Footer başlıkları, telif satırı |
| `line-inverse` | Mavi 600 | Footer içi çizgiler ve kart rozetleri |

Footer her iki temada da koyu mavidir. Koyu temada sayfadan ayrılan lacivert bir bant gibi durur.

```tsx
// ✓
<div className="bg-surface border border-line text-fg">…</div>
<p className="text-fg-secondary">…</p>
<button className="bg-primary text-on-primary hover:bg-primary-hover">Sepete ekle</button>

// ✗ ham skala bileşende
<div className="bg-white border-gray-200 text-gray-900">…</div>
<button className="bg-brand-700 text-white">Sepete ekle</button>

// ✗ keyfi renk
<p className="text-[#555]">…</p>
```

---

## 3. Kullanım kuralları

- **Mavi yalnızca işlevsel yerlerde kullanılır:** logo, ana buton, link, aktif filtre ve sekme, seçili gramaj, odak halkası, Yeni etiketi, seçili favori.
- **Büyük mavi alan yoktur.** Tek istisna footer'dır (`surface-inverse`).
- **Ayrı bir "bilgi" rengi yoktur.** Bilgi mesajları `primary` ve `primary-soft` kullanır.
- **Açık temada gri 400 ve daha açık tonlar metinde kullanılmaz.** Bu yüzden metin için yalnızca `fg`, `fg-secondary`, `fg-muted` token'ları vardır.
- **`fg-muted`, `surface-subtle` üzerinde kullanılmaz.** Açık temada kontrast 4.3:1'e düşer (bkz. bölüm 7). Gri zeminli alanlarda ikincil metin için `fg-secondary` kullanılır.
- **Renk tek başına anlam taşımaz.** Durum, etiket ve seçim her zaman yazı, ikon veya konumla da belirtilir.
- **Listede olmayan renk sitede yer almaz.** Tailwind'in varsayılan paleti (`blue-500`, `zinc-600`…) `@theme` içinde kapatılmıştır.
- **Gradyan, saydam renkli zemin ve renkli gölge kullanılmaz.** Tek saydam renk `overlay`'dir.

---

## 4. Etiket ve fiyat renkleri

| Unsur | Yazı | Kenarlık | Zemin | Not |
|---|---|---|---|---|
| Yeni | `primary` | `primary` | yok | Yeni gelen esanslar |
| İndirimde | `danger` | `danger` | yok | Kırmızının hata dışında kullanıldığı tek yer |
| Outlet | `fg` | `fg` | yok | Outlet ürünleri |
| Kalite kodu, cinsiyet | `fg-secondary` | yok | yok | Kartın üst şeridi |
| İndirimli fiyat | `danger` | — | — | Yeni fiyat |
| Eski fiyat | `fg-muted`, üstü çizili | — | — | İndirimli fiyatın yanında |
| Normal fiyat | `fg` | — | — | — |
| Favori (seçili değil) | `fg-secondary`, çizgi kalp | — | — | — |
| Favori (seçili) | `primary`, dolu kalp | — | — | — |
| Puan yıldızları | `fg` | — | — | Dolu ve boş yıldız aynı renk; sarı yok |
| Doğrulanmış alıcı | `fg-secondary` | `line` | yok | Yorum kartında |

- Bir kartta aynı anda **en fazla bir etiket** bulunur. Öncelik: İndirimde → Yeni → Outlet.
- Etiketlerin hiçbiri dolu renkli rozet değildir.
- Ürün görselinin üzerindeki etiket, görselin açık gri zemini üzerinde durduğu için **her iki temada da açık tema değerlerini** kullanır (bkz. bölüm 6).

---

## 5. Etkileşim durumları

| Durum | Kural |
|---|---|
| Hover — ana buton | `primary` → `primary-hover` |
| Hover — ikincil buton, satır, döşeme, filtre seçeneği | Zemin `surface-subtle` |
| Hover — link | `primary` → `primary-hover` |
| Basılı — ana buton | `primary-active` |
| Odak | 2 px `focus` halkası, 2 px boşlukla. Her zaman görünür; kaldırılmaz. |
| Seçili (filtre, gramaj, sekme) | Kenarlık ve yazı `primary`, zemin `primary-soft` |
| Pasif buton | Zemin `line` (açık: gri 200), yazı `fg-muted` |
| Pasif input | Zemin `surface-subtle`, yazı `fg-muted` |
| Hatalı input | Kenarlık `danger`, altında `danger` renkli mesaj |
| Ziyaret edilmiş link | Renk değişmez |
| Metin seçimi | Açık: zemin mavi 100, yazı mavi 900 · Koyu: zemin mavi 800, yazı beyaz |
| Modal / çekmece arkası | `overlay` |
| Yükleniyor | `skeleton` bloklar; parlama veya dalga animasyonu yok |
| Görsel yok / yüklenmedi | `placeholder` zemin, ortada esans kodu (Mono, `fg-muted`) |

```tsx
// ✓ seçili gramaj
<button aria-pressed={selected}
  className="border border-line text-fg aria-pressed:border-primary aria-pressed:text-primary aria-pressed:bg-primary-soft">
  50 gr
</button>

// ✗ odak halkasını kaldırmak
<button className="outline-none focus:outline-none">…</button>
```

---

## 6. Koyu tema

### Nasıl çalışır

- Varsayılan tema **kullanıcının cihaz ayarıdır** (`prefers-color-scheme`). Kullanıcı header'daki tema düğmesiyle Açık veya Koyu seçebilir; ayrı bir "Sistem" seçeneği yoktur. Seçim yapılmadıysa cihaz ayarı geçerlidir.
- Tema `<html data-theme="light | dark">` niteliğiyle uygulanır. Seçim `next-themes` ile yönetilir ve sayfa ilk açıldığında yanlış tema yanıp sönmez.
- Bütün renkler CSS değişkenidir. `[data-theme="dark"]` altında yalnızca anlamsal token'ların değeri değişir.
- `<html>` üzerinde `color-scheme` tanımlıdır; kaydırma çubukları ve form kontrolleri de temaya uyar.

```tsx
// app/providers.tsx
"use client";
import { ThemeProvider } from "next-themes";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="data-theme" defaultTheme="system" enableSystem disableTransitionOnChange>
      {children}
    </ThemeProvider>
  );
}

// app/layout.tsx
<html lang="tr" suppressHydrationWarning className={`${geist.variable} ${geistMono.variable}`}>
  <body><Providers>{children}</Providers></body>
</html>
```

### Kurallar

- **Bileşenlerde `dark:` varyantı kullanılmaz.** Temaya göre değişmesi gereken her şey token ile çözülür. Bir bileşen `dark:` gerektiriyorsa eksik olan token'dır; önce sorulur.
- **Koyu tema açık temanın tersi değildir.** Koyu temada ana buton açık mavi (mavi 300) ve koyu yazılıdır. Koyu zeminde mavi 700 yeterince okunmaz.
- **Ürün ve nota görselleri temaya göre değişmez.** Açık gri zeminleriyle kalırlar; koyu temada bir galerinin duvarındaki baskılar gibi durur. Görsel üzerine filtre, saydamlık veya karartma uygulanmaz.
- **Görselin üzerindeki öğeler** (etiket, favori kalbi) görselin açık zemini üzerinde durduğu için her iki temada açık tema renklerini kullanır. Bunun için görsel kapsayıcısı `data-theme="light"` ile işaretlenir:

```tsx
// ✓ görselin üzerindeki etiket her iki temada okunur
<div data-theme="light" className="relative bg-placeholder">
  <Image … />
  <span className="eyebrow absolute top-3 left-3 border border-primary px-2 text-primary">Yeni</span>
</div>
```

- **Footer her iki temada da koyu mavidir** (`surface-inverse`).
- **Logo** her iki temada `primary` renginde yazılır.
- **Her yeni sayfa ve bileşen iki temada da kontrol edilir.**

---

## 7. Kontrast

Bütün metinlerde kontrast **en az 4.5:1**'dir. Aşağıdaki çiftler hesaplanmıştır; tabloda olmayan bir çift kullanılacaksa önce kontrastı ölçülür.

**Açık tema**

| Metin | Zemin | Kontrast | Durum |
|---|---|---|---|
| `fg` #101828 | `surface` #FFFFFF | 17.8 | ✓ |
| `fg` | `surface-subtle` #F6F7F9 | 16.6 | ✓ |
| `fg-secondary` #4E5561 | `surface` | 7.5 | ✓ |
| `fg-secondary` | `surface-subtle` | 7.0 | ✓ |
| `fg-muted` #6E7682 | `surface` | 4.6 | ✓ |
| `fg-muted` | `surface-subtle` | 4.3 | ✗ kullanılmaz |
| `primary` #1D3E9E | `surface` | 9.4 | ✓ |
| `primary` | `primary-soft` #F2F5FD | 8.6 | ✓ |
| `on-primary` #FFFFFF | `primary` | 9.4 | ✓ |
| `danger` #A33A3A | `surface` | 6.5 | ✓ |
| `danger` | `danger-bg` | 5.4 | ✓ |
| `success` #2F6B4F | `success-bg` | 5.5 | ✓ |
| `warning` #8A5F17 | `warning-bg` | 4.9 | ✓ |
| `fg-inverse` #FFFFFF | `surface-inverse` #0F2260 | 14.8 | ✓ |
| `fg-inverse-muted` #C9D5F3 | `surface-inverse` | 10.1 | ✓ |

**Koyu tema**

| Metin | Zemin | Kontrast | Durum |
|---|---|---|---|
| `fg` #E8ECF2 | `surface` #0C1018 | 16.1 | ✓ |
| `fg-secondary` #A9B2C1 | `surface` | 8.9 | ✓ |
| `fg-muted` #7F8A9C | `surface` | 5.5 | ✓ |
| `fg-muted` | `surface-subtle` #121826 | 5.1 | ✓ |
| `primary` #97ACE3 | `surface` | 8.4 | ✓ |
| `on-primary` #0A1640 | `primary` #97ACE3 | 7.9 | ✓ |
| `danger` #F08A8A | `surface` | 7.9 | ✓ |
| `danger` | `danger-bg` #2D1517 | 7.1 | ✓ |
| `success` #7DC4A0 | `surface` | 9.3 | ✓ |
| `warning` #E0B36A | `surface` | 9.8 | ✓ |

---

## 8. Token tanımı

Renklerin tek kaynağı `app/globals.css`'tir.

```css
@import "tailwindcss";

/* Koyu tema yalnızca data-theme ile açılır (bileşenlerde dark: kullanılmaz) */
@custom-variant dark (&:where([data-theme="dark"], [data-theme="dark"] *));

@theme {
  --color-*: initial;
  --color-white: #ffffff;
  --color-black: #000000;

  /* Ham skalalar — bileşende kullanılmaz */
  --color-brand-50: #f2f5fd;  --color-brand-100: #e6ecfa; --color-brand-200: #c9d5f3;
  --color-brand-300: #97ace3; --color-brand-400: #6886d4; --color-brand-500: #3f62c4;
  --color-brand-600: #2c4db0; --color-brand-700: #1d3e9e; --color-brand-800: #16307d;
  --color-brand-900: #0f2260; --color-brand-950: #0a1640;

  --color-gray-50: #f6f7f9;  --color-gray-100: #eceef1; --color-gray-200: #dde1e6;
  --color-gray-300: #c5cbd3; --color-gray-400: #9aa2ad; --color-gray-500: #6e7682;
  --color-gray-600: #4e5561; --color-gray-700: #363c46; --color-gray-800: #22262e;
  --color-gray-900: #101828;

  --color-ink-50: #e8ecf2;  --color-ink-200: #a9b2c1; --color-ink-400: #7f8a9c;
  --color-ink-600: #344055; --color-ink-700: #232b3a; --color-ink-800: #1a2130;
  --color-ink-850: #161d2c; --color-ink-900: #121826; --color-ink-950: #0c1018;

  /* Anlamsal token'lar — açık tema değerleri */
  --color-surface: var(--color-white);
  --color-surface-subtle: var(--color-gray-50);
  --color-surface-raised: var(--color-white);
  --color-fg: var(--color-gray-900);
  --color-fg-secondary: var(--color-gray-600);
  --color-fg-muted: var(--color-gray-500);
  --color-line: var(--color-gray-200);
  --color-line-subtle: var(--color-gray-100);
  --color-line-strong: var(--color-gray-300);

  --color-primary: var(--color-brand-700);
  --color-primary-hover: var(--color-brand-800);
  --color-primary-active: var(--color-brand-900);
  --color-on-primary: var(--color-white);
  --color-primary-soft: var(--color-brand-50);
  --color-focus: var(--color-brand-500);

  --color-success: #2f6b4f;  --color-success-bg: #e8f1ec;
  --color-warning: #8a5f17;  --color-warning-bg: #f6eedf;
  --color-danger: #a33a3a;   --color-danger-bg: #f6e7e7;

  --color-overlay: rgb(16 24 40 / 0.4);
  --color-skeleton: var(--color-gray-100);
  --color-placeholder: var(--color-gray-100);

  --color-surface-inverse: var(--color-brand-900);
  --color-fg-inverse: var(--color-white);
  --color-fg-inverse-muted: var(--color-brand-200);
  --color-line-inverse: var(--color-brand-600);
}

@layer base {
  :root {
    color-scheme: light;
  }

  /* Koyu temanın içindeki açık kapsayıcılar (ör. ürün görseli) için açık değerler tekrar tanımlanır */
  [data-theme="light"] {
    color-scheme: light;

    --color-surface: var(--color-white);
    --color-surface-subtle: var(--color-gray-50);
    --color-surface-raised: var(--color-white);
    --color-fg: var(--color-gray-900);
    --color-fg-secondary: var(--color-gray-600);
    --color-fg-muted: var(--color-gray-500);
    --color-line: var(--color-gray-200);
    --color-line-subtle: var(--color-gray-100);
    --color-line-strong: var(--color-gray-300);

    --color-primary: var(--color-brand-700);
    --color-primary-hover: var(--color-brand-800);
    --color-primary-active: var(--color-brand-900);
    --color-on-primary: var(--color-white);
    --color-primary-soft: var(--color-brand-50);
    --color-focus: var(--color-brand-500);

    --color-success: #2f6b4f;  --color-success-bg: #e8f1ec;
    --color-warning: #8a5f17;  --color-warning-bg: #f6eedf;
    --color-danger: #a33a3a;   --color-danger-bg: #f6e7e7;

    --color-overlay: rgb(16 24 40 / 0.4);
    --color-skeleton: var(--color-gray-100);
    --color-placeholder: var(--color-gray-100);
  }

  /* Koyu tema: yalnızca değerler değişir, token adları aynı kalır */
  [data-theme="dark"] {
    color-scheme: dark;

    --color-surface: var(--color-ink-950);
    --color-surface-subtle: var(--color-ink-900);
    --color-surface-raised: var(--color-ink-850);
    --color-fg: var(--color-ink-50);
    --color-fg-secondary: var(--color-ink-200);
    --color-fg-muted: var(--color-ink-400);
    --color-line: var(--color-ink-700);
    --color-line-subtle: var(--color-ink-800);
    --color-line-strong: var(--color-ink-600);

    --color-primary: var(--color-brand-300);
    --color-primary-hover: var(--color-brand-200);
    --color-primary-active: var(--color-brand-400);
    --color-on-primary: var(--color-brand-950);
    --color-primary-soft: #141f3d;
    --color-focus: var(--color-brand-400);

    --color-success: #7dc4a0;  --color-success-bg: #12261d;
    --color-warning: #e0b36a;  --color-warning-bg: #2a2111;
    --color-danger: #f08a8a;   --color-danger-bg: #2d1517;

    --color-overlay: rgb(0 0 0 / 0.6);
    --color-skeleton: var(--color-ink-800);
    --color-placeholder: var(--color-ink-800);
    /* inverse token'lar iki temada aynıdır */
  }

  html {
    background: var(--color-surface);
    color: var(--color-fg);
  }

  ::selection {
    background: var(--color-brand-100);
    color: var(--color-brand-900);
  }
  [data-theme="dark"] ::selection {
    background: var(--color-brand-800);
    color: var(--color-white);
  }

  :focus-visible {
    outline: 2px solid var(--color-focus);
    outline-offset: 2px;
  }
}
```

---

## Yapılmayacaklar (özet)

- Bileşende ham skala (`bg-brand-700`, `text-gray-600`) veya keyfi renk (`text-[#555]`)
- Bileşende `dark:` varyantı
- Tailwind varsayılan paleti (`blue-500`, `slate-…`, `zinc-…`)
- Büyük mavi alan (footer hariç), gradyan, renkli gölge
- Dolu renkli rozet; bir kartta birden fazla etiket
- Açık temada gri 400 ve daha açık tonla metin; gri zeminde `fg-muted`
- Sarı yıldız, yeşil "stokta" rozeti gibi sektör alışkanlıkları
- Odak halkasını kaldırmak
- Ürün görseline koyu temada filtre veya karartma uygulamak
- Rengi tek başına anlam taşıyıcı olarak kullanmak

## Kontrol listesi

Yeni bir sayfa veya bileşen bitince:

- [ ] Yalnızca anlamsal token'lar kullanıldı; ham skala ve keyfi renk yok.
- [ ] `dark:` varyantı yok; bileşen iki temada da doğru görünüyor.
- [ ] Mavi yalnızca işlevsel yerlerde; sayfada tek ana buton.
- [ ] Metin–zemin çiftleri kontrast tablosunda ✓ olanlardan.
- [ ] Gri zeminli alanlarda `fg-muted` yok.
- [ ] Etiket en fazla bir tane ve doğru renkte.
- [ ] Hover, odak, seçili, pasif ve hata durumları tanımlı.
- [ ] Görsel üzerindeki öğeler `data-theme="light"` kapsayıcısında.
