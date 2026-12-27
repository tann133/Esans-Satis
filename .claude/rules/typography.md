# Tipografi kuralları — Esans Satış

Bu dosya sitedeki tüm metinlerin nasıl yazılacağını belirler: fontlar, kalınlıklar, boyut ölçeği, başlık seviyeleri, Mono kullanımı, sayı biçimi ve satır kuralları.

Bu dosyada yer almayanlar:
- Metin renkleri → `colors.md`
- Boşluklar, ızgara, sayfa yerleşimi → `layout.md`
- Bileşenlerin tasarımı (buton, kart, filtre…) → `components.md`
- Metinlerin içeriği ve ses tonu → `voice.md`

---

## Temel ilke

Sitenin ana tasarım unsuru tipografidir. Hiyerarşi renk veya görselle değil; **boyut, kalınlık ve boşlukla** kurulur. Tipografi soğuk, sakin ve kesindir. Hiçbir metin bağırmaz.

Kural öncelik sırası: bu dosyadaki token'lar → token yoksa sor, keyfi değer üretme.

---

## 1. Fontlar

Sitede yalnızca iki font vardır:

| Font | Tailwind | Kullanım |
|---|---|---|
| Geist | `font-sans` (varsayılan) | Başlıklar, metin, menü, buton, form |
| Geist Mono | `font-mono` | Yalnızca veri ve küçük etiketler (bkz. bölüm 5) |

Fontlar `next/font/google` ile yüklenir. Başka font, başka yükleme yöntemi (CDN `<link>`, `@import`) kullanılmaz.

```ts
// app/fonts.ts
import { Geist, Geist_Mono } from "next/font/google";

export const geist = Geist({
  subsets: ["latin", "latin-ext"], // latin-ext Türkçe karakterler için zorunlu
  weight: ["300", "400", "500"],
  variable: "--font-geist",
  display: "swap",
});

export const geistMono = Geist_Mono({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500"],
  variable: "--font-geist-mono",
  display: "swap",
});
```

```tsx
// app/layout.tsx
<html lang="tr" className={`${geist.variable} ${geistMono.variable}`}>
```

```css
/* app/globals.css */
@theme inline {
  --font-sans: var(--font-geist), ui-sans-serif, system-ui, sans-serif;
  --font-mono: var(--font-geist-mono), ui-monospace, monospace;
}
```

- `lang="tr"` zorunludur (bkz. bölüm 8).
- `--font-sans` adı next/font değişkenine **verilmez**; Tailwind'in kendi değişkeniyle çakışır. next/font tarafında `--font-geist` kullanılır.

---

## 2. Kalınlık

Yalnızca üç kalınlık vardır. Diğerleri `@theme` içinde kapatılmıştır.

| Sınıf | Değer | Kullanım |
|---|---|---|
| `font-light` | 300 | Yalnızca Display |
| `font-normal` | 400 | Başlıklar (H1, H2), tüm metin, veri |
| `font-medium` | 500 | H3, buton, form etiketi, metin içi vurgu |

- 600 ve 700 kullanılmaz. `font-semibold`, `font-bold` yoktur.
- Vurgu kalın yazıyla değil boyut, boşluk veya konumla yapılır. Metin içinde gerçekten vurgu gerekiyorsa `font-medium` kullanılır.
- Ölçekteki stillerin kalınlığı token'da tanımlıdır; ayrıca kalınlık sınıfı eklenmez.

```tsx
// ✓
<h1 className="text-h1">Odunsu akşam esansı</h1>
<p>Fiyatlara <strong className="font-medium">KDV dahildir</strong>.</p>

// ✗
<h1 className="text-h1 font-bold">Odunsu akşam esansı</h1>
<p className="font-semibold">Fiyatlara KDV dahildir.</p>
```

---

## 3. Ölçek

Sitedeki her metin aşağıdaki stillerden birini kullanır. Boyut, satır aralığı, harf aralığı ve kalınlık stilin içinde tanımlıdır; tek sınıf yeterlidir.

| Stil | Sınıf | Masaüstü → mobil | Kalınlık | Satır aralığı | Harf aralığı | Kullanım |
|---|---|---|---|---|---|---|
| Display | `text-display` | 56 → 36 px | 300 | 1.05 | −0.03em | Ana sayfa giriş başlığı |
| H1 | `text-h1` | 40 → 30 px | 400 | 1.1 | −0.02em | Sayfa başlığı, ürün detayında ürün adı |
| H2 | `text-h2` | 28 → 24 px | 400 | 1.2 | −0.015em | Bölüm başlığı, galeri kartında ürün adı |
| H3 | `text-h3` | 20 → 18 px | 500 | 1.3 | −0.01em | Kart başlığı, alt bölüm başlığı |
| Gövde L | `text-body-lg` | 18 px | 400 | 1.6 | 0 | Ürün açıklaması, giriş metni |
| Makale | `text-article` | 18 px | 400 | 1.7 | 0 | Rehber, blog, karışım oranları metni |
| Gövde | `text-body` | 16 px | 400 | 1.6 | 0 | Genel metin, form alanları |
| Küçük | `text-small` | 14 px | 400 | 1.5 | 0 | Yardımcı metin, menü, muadil bilgisi |
| Buton | `text-button` | 14 px | 500 | 1 | 0.01em | Buton ve buton gibi davranan linkler |
| Etiket | `text-label` + `font-mono` | 12 px | 400 | 1.4 | 0.06em | Kategori, bölüm üst etiketi, ürün etiketi |
| Veri | `text-data` + `font-mono` | 15 px | 400 | 1.5 | 0 | Kod, gramaj, liste fiyatı |
| Fiyat | `text-price` + `font-mono` | 24 → 22 px | 400 | 1.2 | 0 | Ürün detayındaki ana fiyat |

- Mobil boyutlar breakpoint ile değil `clamp()` ile, ekran genişliğine göre akarak değişir. Ekstra `md:text-*` sınıfı eklenmez.
- Hazır yardımcılar: `eyebrow` = Etiket stili + Mono + yardımcı metin rengi; `data` = Mono + hizalı rakamlar.
- Tailwind'in varsayılan boyutları (`text-sm`, `text-lg`, `text-2xl`…) `@theme` içinde kapatılmıştır.
- Keyfi değer kullanılmaz: `text-[17px]`, `leading-[1.35]`, `tracking-[0.2em]` yasaktır. İhtiyaç ölçeğe uymuyorsa yeni değer üretilmez, önce sorulur.

```tsx
// ✓
<p className="eyebrow">Katalog</p>
<h2 className="text-h2">Öne çıkan esanslar</h2>
<p className="text-small text-fg-secondary">Fiyatlara KDV dahildir.</p>

// ✗
<p className="text-xs uppercase tracking-widest">Katalog</p>
<h2 className="text-3xl font-semibold">Öne çıkan esanslar</h2>
<p className="text-[13px]">Fiyatlara KDV dahildir.</p>
```

### Token tanımı

Ölçeğin tek kaynağı `app/globals.css` içindeki `@theme` bloğudur:

```css
@theme {
  --font-weight-*: initial;
  --font-weight-light: 300;
  --font-weight-normal: 400;
  --font-weight-medium: 500;

  --text-*: initial;

  --text-display: clamp(2.25rem, 1.5rem + 3vw, 3.5rem);
  --text-display--line-height: 1.05;
  --text-display--letter-spacing: -0.03em;
  --text-display--font-weight: 300;

  --text-h1: clamp(1.875rem, 1.5rem + 1.5vw, 2.5rem);
  --text-h1--line-height: 1.1;
  --text-h1--letter-spacing: -0.02em;
  --text-h1--font-weight: 400;

  --text-h2: clamp(1.5rem, 1.35rem + 0.6vw, 1.75rem);
  --text-h2--line-height: 1.2;
  --text-h2--letter-spacing: -0.015em;
  --text-h2--font-weight: 400;

  --text-h3: clamp(1.125rem, 1.05rem + 0.3vw, 1.25rem);
  --text-h3--line-height: 1.3;
  --text-h3--letter-spacing: -0.01em;
  --text-h3--font-weight: 500;

  --text-body-lg: 1.125rem;
  --text-body-lg--line-height: 1.6;

  --text-article: 1.125rem;
  --text-article--line-height: 1.7;

  --text-body: 1rem;
  --text-body--line-height: 1.6;

  --text-small: 0.875rem;
  --text-small--line-height: 1.5;

  --text-button: 0.875rem;
  --text-button--line-height: 1;
  --text-button--letter-spacing: 0.01em;
  --text-button--font-weight: 500;

  --text-label: 0.75rem;
  --text-label--line-height: 1.4;
  --text-label--letter-spacing: 0.06em;

  --text-data: 0.9375rem;
  --text-data--line-height: 1.5;

  --text-price: clamp(1.375rem, 1.3rem + 0.3vw, 1.5rem);
  --text-price--line-height: 1.2;
}

@utility data {
  font-family: var(--font-mono);
  font-variant-numeric: tabular-nums;
}

@utility eyebrow {
  font-family: var(--font-mono);
  font-size: var(--text-label);
  line-height: var(--text-label--line-height);
  letter-spacing: var(--text-label--letter-spacing);
  color: var(--color-fg-secondary); /* renk: colors.md */
}
```

---

## 4. Başlıklar ve HTML seviyeleri

- Her sayfada **tek bir `<h1>`** bulunur.
- Başlık seviyesi **anlama** göre seçilir, görünüşe göre değil. Görünüş stil sınıfıyla verilir.
- Seviye atlanmaz: `h2`'den sonra `h4` gelmez.
- Başlık olmayan bir metin, büyük görünsün diye başlık etiketiyle yazılmaz.

```tsx
// ✓ Ürün kartı listenin içinde bir alt başlıktır; seviyesi h3, görünüşü H3
<h3 className="text-h3">Odunsu akşam esansı</h3>

// ✓ Galeri kartı: seviye h3, görünüş daha büyük
<h3 className="text-h2">Odunsu akşam esansı</h3>

// ✗ Sayfada ikinci h1
<h1 className="text-h2">Öne çıkan esanslar</h1>

// ✗ Büyük görünsün diye başlık etiketi
<h2 className="text-small">50 gr</h2>
```

`h1`, `h2`, `h3` için `@layer base` içinde varsayılan stil tanımlıdır (`text-h1` vb.). Sınıf verilmeyen başlık yine doğru görünür.

---

## 5. Mono kullanımı

Geist Mono yalnızca şu yerlerde kullanılır:

| Nerede | Örnek | Stil |
|---|---|---|
| Esans kodu | ES-1042 | `data text-data` |
| Gramaj ve fiyat | 30 gr · 1.250,00 ₺ | `data text-data` / `data text-price` |
| Kalite kodu, cinsiyet (kartın üst şeridi) | DELUX · Erkek | `eyebrow` |
| Kategori ve bölüm üst etiketi | Katalog, Rehber | `eyebrow` |
| Ürün etiketleri | Yeni, İndirimde, Outlet | `eyebrow` |
| Puan, sonuç sayısı, filtre sayıları | 4,6 · 128 sonuç | `data` |
| Metin içindeki oran, miktar, süre | %20, 50 gr, 48 saat | `data` (satır içi `<span>`) |
| Dosya bilgisi | PDF · 240 KB | `eyebrow` |

- Mono **gövde metninde, başlıkta, butonda ve menüde kullanılmaz.**
- Rakam içeren her Mono metin `tabular-nums` kullanır; `data` yardımcısı bunu içerir. Böylece alt alta gelen fiyatlar hizalanır.

```tsx
// ✓
<span className="data text-data">1.250,00 ₺</span>
<p className="text-article">
  Karışımda esansı <span className="data">%20</span> oranında kullanın.
</p>

// ✗
<h3 className="font-mono">Odunsu akşam esansı</h3>
<span className="text-body">1.250,00 ₺</span>   {/* fiyat Mono değil */}
```

---

## 6. Ürün adı ve muadil bilgisi

Ürün adı her zaman muadil bilgisinin üstünde durur. Muadil bilgisi her zaman bir alt stilde ve yardımcı metin rengindedir.

| Yer | Ürün adı | Muadil bilgisi |
|---|---|---|
| Ürün kartı (katalog) | `text-h3` | `text-small` |
| Galeri kartı | `text-h2` | `text-body` |
| Ürün detayı | `text-h1` | `text-body-lg` |
| Liste görünümü (tek satır) | `text-body font-medium` | `text-small` |

- **Kartlarda (katalog ve galeri) ürün adı gösterilmez.** Başlık yerine muadil parfüm iki satırda yazılır (`EquivalentTitle`): 1. satır marka (`text-small`, `fg-secondary`), 2. satır parfüm adı (`text-small font-medium`, `fg`) ve ardından soluk ibare "muadil esans" (`text-label`, `fg-muted`; Mono değil). Büyük galeri kartında marka ve parfüm adı `text-body`, ibare `text-small`. Ürün adı yalnızca ürün detayında ve liste görünümünde görünür.
- Kartta ürün adı en fazla **2 satır** (`line-clamp-2`), muadil bilgisi **1 satır** (`line-clamp-1`). Detay sayfasında kesme yapılmaz.

```tsx
// ✓ Ürün kartı
<h3 className="text-h3 line-clamp-2">{product.name}</h3>
<p className="text-small text-fg-secondary line-clamp-1">{product.equivalent}</p>
```

---

## 7. Uzun metin (rehber, blog, karışım oranları)

- Metin `text-article` kullanır ve satır genişliği en fazla `max-w-prose` (≈ 65 karakter) olur.
- Makale başlığı `text-h1`. Üstünde `eyebrow` ile tür (Rehber, Blog, Karışım oranları), altında `text-small` ile tarih ve okuma süresi.
- Ara başlıklar `h2` / `h3`. Paragraflar arası boşluk `layout.md`'de tanımlıdır.
- Liste maddeleri gövde metniyle aynı stildedir; daha küçük yazılmaz.

```tsx
// ✓
<article className="max-w-prose mx-auto">
  <p className="eyebrow">Rehber</p>
  <h1 className="text-h1">Esans ve alkol karışım oranları</h1>
  <p className="text-small text-fg-muted">12 Kasım 2026 · 6 dk okuma</p>
  <div className="text-article">…</div>
</article>
```

---

## 8. Yazım biçimi

**Cümle düzeni.** Başlıklar, butonlar, menüler ve etiketler cümle düzeninde yazılır: yalnızca ilk harf ve özel adlar büyük.

```
✓ Öne çıkan esanslar      ✓ Sepete ekle      ✓ Koku aileleri
✗ Öne Çıkan Esanslar      ✗ SEPETE EKLE      ✗ KOKU AİLELERİ
```

**Büyük harf.**
- `uppercase` sınıfı kullanılmaz.
- İstisna: kalite kodları (TOP, DELUX, HP, MP, TT) ve esans kodları (ES-1042) her zaman büyük harftir. Bunlar veride zaten büyük harfle tutulur; CSS ile dönüştürülmez.
- Kodda büyük harfe çevirmek gerekirse `toUpperCase()` değil `toLocaleUpperCase("tr-TR")` kullanılır.

**Türkçe.**
- `<html lang="tr">` zorunludur. Tarayıcının heceleme, büyük/küçük harf dönüşümü ve ekran okuyucu davranışı buna bağlıdır.
- Türkçe karakterler (ç, ğ, ı, İ, ö, ş, ü) hiçbir yerde ASCII karşılıklarıyla yazılmaz.

**İtalik.**
- İtalik kullanılmaz. `italic` sınıfı yasaktır.
- `<em>` ve `<i>` için `@layer base` içinde `font-style: normal` tanımlıdır; vurgu gerekiyorsa `font-medium` kullanılır.

---

## 9. Sayı ve fiyat gösterimi

Bütün sayılar tek bir yardımcı dosyadan biçimlendirilir. Bileşen içinde elle biçimlendirme yapılmaz.

| Tür | Biçim | Örnek |
|---|---|---|
| Fiyat | Binlik nokta, ondalık virgül, 2 ondalık, sonda ₺ | 1.250,00 ₺ |
| Gramaj | Rakam + boşluk + gr | 30 gr · 1000 gr (asla "1 kg") |
| Gram başı fiyat | 1 gr = fiyat | 1 gr = 3,20 ₺ |
| Yüzde | % rakamın önünde, boşluksuz | %20 |
| Puan | 1 ondalık, virgül | 4,6 |
| Adet | Binlik nokta | 1.284 sonuç |

```ts
// lib/format.ts
const priceFormatter = new Intl.NumberFormat("tr-TR", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export const formatPrice = (value: number) => `${priceFormatter.format(value)} ₺`;
export const formatGrams = (grams: number) => `${grams} gr`;
export const formatPercent = (value: number) => `%${Math.round(value)}`;
export const formatRating = (value: number) =>
  new Intl.NumberFormat("tr-TR", { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(value);
export const formatCount = (value: number) => new Intl.NumberFormat("tr-TR").format(value);
```

```tsx
// ✓
<span className="data text-data">{formatPrice(product.price30)}</span>

// ✗
<span>{product.price30} TL</span>
<span>₺{product.price30.toFixed(2)}</span>
```

- Fiyatın yanındaki para birimi her zaman "₺" işaretidir; "TL" yazılmaz.
- Fiyat ile ₺ arasındaki boşluk kırılmaz: biçimlendirici normal boşluk yerine ` ` (bölünmez boşluk) kullanabilir.

---

## 10. Satır kırılımı ve kesme

- Başlıklarda `text-balance`: satırlar dengeli dağılır, tek kelime alt satırda kalmaz.
- Paragraflarda `text-pretty`: son satırda tek kelime kalması önlenir.
- Bu iki kural `@layer base` içinde `h1, h2, h3` ve `p` için varsayılan olarak tanımlıdır.
- Kesme yalnızca kartlarda ve listelerde yapılır (`line-clamp-*`). Detay sayfasında ve makalede metin kesilmez.
- Kesilen metnin tamamı `title` niteliğinde veya erişilebilir adda bulunur.

```css
@layer base {
  h1, h2, h3 { text-wrap: balance; }
  p { text-wrap: pretty; }
  em, i { font-style: normal; }
}
```

---

## 11. Erişilebilirlik

- Sitedeki en küçük metin **12 px**'tir (`text-label`). Daha küçük metin kullanılmaz.
- Form alanlarında metin en az 16 px'tir (`text-body`); iOS'ta yakınlaştırmayı engeller.
- Metin ile zemin arasındaki kontrast en az 4.5:1 olmalıdır. Hangi metin renginin nerede kullanılacağı `colors.md`'dedir.
- Metin boyutları `rem` cinsindendir; kullanıcının tarayıcı yazı boyutu ayarına uyar. Kök font boyutu değiştirilmez.

---

## Yapılmayacaklar (özet)

- Geist ve Geist Mono dışında font
- 600 / 700 kalınlık (`font-semibold`, `font-bold`)
- Tailwind varsayılan boyutları (`text-sm`, `text-xl`…) ve keyfi değerler (`text-[15px]`)
- `uppercase`, `italic`, Her Kelimesi Büyük başlıklar
- Gövde metninde veya başlıkta Mono; Mono olmayan fiyat
- Sayfada birden fazla `h1`, atlanan başlık seviyeleri
- Elle biçimlendirilmiş fiyat ("1250 TL", "₺1250")
- 12 px'ten küçük metin

## Kontrol listesi

Yeni bir sayfa veya bileşen bitince:

- [ ] Her metin ölçekteki bir stili kullanıyor; keyfi değer yok.
- [ ] Yalnızca 300, 400, 500 kalınlıkları var.
- [ ] Sayfada tek `h1` var, seviyeler sıralı.
- [ ] Kod, gramaj, fiyat ve etiketler Mono; rakamlar hizalı.
- [ ] Fiyatlar `formatPrice`, gramajlar `formatGrams` ile yazılmış.
- [ ] Metinler cümle düzeninde; büyük harf yalnızca kodlarda.
- [ ] Kartlarda ürün adı en fazla 2, muadil bilgisi 1 satır.
- [ ] Uzun metin `max-w-prose` içinde.
- [ ] 12 px'ten küçük metin yok.
