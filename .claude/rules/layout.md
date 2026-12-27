# Düzen kuralları — Esans Satış

Bu dosya sitenin iskeletini belirler: içerik genişliği, boşluklar, ızgara, breakpoint'ler, köşe, çizgi ve gölge, katman sırası, sayfa türleri ve her sayfa türünün yerleşimi.

Bu dosyada yer almayanlar:
- Metin stilleri ve satır genişliği → `typography.md`
- Çizgi, zemin ve karartma renkleri → `colors.md`
- Header'ın gizlenmesi, çekmecelerin açılması gibi hareketler → `motion.md`
- Bileşenlerin iç ölçüleri (buton yüksekliği, kart içi boşluk, gramaj kutusu…) → `components.md`
- Hangi bilginin kartta, hangisinin detayda olduğu → `product.md`

---

## Temel ilke

Düzen sakin, ölçülü ve öngörülebilirdir. Her sayfa aynı iskelet üzerine kurulur; boşluklar sabit bir listeden gelir; hiçbir öğe rastgele bir yerde durmaz. Lüks hissi bolluktan değil, **bol boşluk ve kusursuz hizalamadan** gelir.

Kural öncelik sırası: bu dosyadaki değerler → değer yoksa sor, keyfi değer üretme. `p-[18px]`, `gap-[22px]`, `max-w-[1100px]` gibi keyfi değerler yasaktır.

---

## 1. Ekran boyutları

Üç düzen kademesi vardır. Tailwind'in varsayılan breakpoint'leri kullanılır.

| Kademe | Genişlik | Izgara | Sütun aralığı | Kenar boşluğu |
|---|---|---|---|---|
| Mobil | < 768 px | 4 sütun | 16 px | 20 px |
| Tablet | 768–1023 px (`md:`) | 8 sütun | 24 px | 32 px |
| Masaüstü | ≥ 1024 px (`lg:`) | 12 sütun | 24 px | 32 px |

| Breakpoint | Ne değişir |
|---|---|
| `sm:` 640 px | Yalnızca küçük ayarlar (ör. iki buton yan yana gelir). Düzen kademesi değişmez |
| `md:` 768 px | Kenar boşluğu 20 → 32 px, kart aralığı 16 → 24 px, 8 sütunlu ızgara |
| `lg:` 1024 px | 12 sütunlu ızgara, filtre paneli yan panele geçer, ürün detayı iki sütun olur, masaüstü header, bölüm boşluğu 64 → 96 px |
| `xl:` 1280 px | İçerik 1280 px'te durur, ekran genişledikçe yalnızca kenarlar büyür |

- Tasarım mobilden başlayarak yazılır: önce sınıfsız (mobil), sonra `md:` ve `lg:`.
- `2xl:` kullanılmaz; 1280 px'in üstünde düzen değişmez.

---

## 2. İçerik kabı

- Sayfa içeriği en fazla **1280 px** genişliktedir ve ortalanır.
- Zemin rengi olan bölümler (güven bandı, footer, üst şerit) **ekranın kenarına kadar** uzanır; içerikleri yine 1280 px'lik kabın içinde durur.
- Galeri bölümleri de dahil **hiçbir içerik kabın dışına taşmaz.** Tek istisna mobil ürün detayındaki ana görseldir: kenardan kenara uzanır.

```tsx
// ✓ tam genişlik zemin, kap içinde içerik
<section className="bg-surface-subtle">
  <div className="site-container section-y">…</div>
</section>

// ✗ kendi genişliğini tanımlayan bölüm
<section className="mx-auto max-w-[1200px] px-[28px]">…</section>
```

| Yardımcı | Ne yapar |
|---|---|
| `site-container` | `max-w-site` (1280 px) + ortalama + kenar boşluğu (20 → 32 px) |
| `section-y` | Bölümün üst ve alt boşluğu (64 → 96 px) |
| `max-w-prose` | Uzun metin genişliği (≈ 65 karakter; `typography.md`) |
| `max-w-media` | Makale içindeki görsel ve tablolar (880 px) |
| `max-w-form` | Formlar (480 px) |

---

## 3. Boşluklar

Bütün boşluklar 4'ün katıdır ve yalnızca aşağıdaki değerler kullanılır:

| px | 4 | 8 | 12 | 16 | 20 | 24 | 32 | 40 | 48 | 64 | 96 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Tailwind | `1` | `2` | `3` | `4` | `5` | `6` | `8` | `10` | `12` | `16` | `24` |

Değerler anlamına göre seçilir; birbirine ait olan yakın, ayrı olan uzak durur:

| Ne arasında | Boşluk |
|---|---|
| Bir bileşenin iç parçaları (ikon–yazı, etiket–değer) | 8–12 px |
| Bileşenin iç kenar boşluğu (kart, satır, panel) | 16–24 px |
| Birbiriyle ilgili öğeler (başlık–açıklama, form alanları) | 8–20 px |
| İlgili gruplar (kart grubu, filtre grupları, karar alanının parçaları) | 24–32 px |
| Bölüm başlığı ile bölüm içeriği | 32–40 px |
| Bölümler | 64 px (mobil) · 96 px (masaüstü) |
| Kartlar arası | 16 px (mobil) · 24 px (tablet ve üstü) |

- Kardeş öğeler arasındaki boşluk `gap` ile verilir; tek tek `margin` ile değil.
- Negatif margin kullanılmaz.

```tsx
// ✓
<div className="flex flex-col gap-3">…</div>
<div className="grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-3">…</div>

// ✗
<div className="mb-[18px]">…</div>
<div className="space-y-7">…</div>   {/* 28 px listede yok */}
```

---

## 4. Izgara

- Sayfa yerleşimleri (ürün detayı, sepet, bölüm başlığı–içerik) **sayfa ızgarasıyla** kurulur: 4 / 8 / 12 sütun.
- Ürün ızgaraları kendi sütun sayılarıyla çalışır (bkz. bölüm 9).
- Sütunlar `grid-cols-12` ve `col-span-*` ile verilir; yüzde veya sabit piksel genişlik verilmez (filtre paneli hariç).

```tsx
// ✓ ürün detayı
<div className="grid grid-cols-4 gap-x-4 gap-y-10 md:grid-cols-8 md:gap-x-6 lg:grid-cols-12">
  <div className="col-span-4 md:col-span-8 lg:col-span-7">{/* görsel */}</div>
  <div className="col-span-4 md:col-span-8 lg:col-span-5">{/* karar alanı */}</div>
</div>
```

---

## 5. Biçim: köşe, çizgi, gölge

**Köşe**
- Bütün köşeler keskindir: buton, input, kart, panel, modal, çekmece, etiket, görsel.
- Tek istisna dairesel nota görselleri ve dairesel öğelerdir (`rounded-full`).
- Tailwind'in köşe değerleri `@theme` içinde kapatılmıştır; `rounded`, `rounded-md`, `rounded-xl` çalışmaz.

**Çizgi**
- Her çizgi **1 px**'tir (`border`, `border-t`…). `border-2` ve kalın çizgi kullanılmaz.
- Seçili öğede de çizgi 1 px kalır; seçim renkle gösterilir.
- Döşeme ızgaralarında (koku aileleri gibi) kutular arasında boşluk bırakılmaz, 1 px çizgi kullanılır.

**Gölge**
- Gölge kullanılmaz; ayrım çizgi ve boşlukla yapılır.
- Tek istisna sayfanın üzerine açılan katmanlardır (açılır menü, arama önerileri, sıralama listesi, mini sepet): `shadow-popover`.
- Modal ve çekmece gölge kullanmaz; arkalarındaki karartma yeterlidir.

**Yok**
- Gradyan, doku, bulanıklık (`backdrop-blur`), parlama, iç gölge.

```tsx
// ✓
<article className="border border-line bg-surface">…</article>

// ✗
<article className="rounded-xl shadow-lg ring-1 ring-black/5">…</article>
```

**Görsel oranları**

| Görsel | Oran | Tailwind |
|---|---|---|
| Ürün görseli (kart, detay, galeri) | 4:5 | `aspect-4/5` |
| Ürün küçük görseli (detay altındaki) | 1:1 | `aspect-square` |
| Blog ve rehber kapağı | 3:2 | `aspect-3/2` |
| Nota görseli | 1:1 daire | `aspect-square rounded-full` |

Görseller oranlarını korur ve kutularını doldurur (`object-cover`). Görsel yüklenmeden önce de kutu aynı boyuttadır; sayfa kaymaz.

---

## 6. Katman sırası

| Katman | z-index |
|---|---|
| Sayfa içi sabit öğeler (filtre paneli, karar alanı) | 10 |
| Mobil fiyat şeridi | 30 |
| Header | 40 |
| Açılır menü, arama önerileri | 50 |
| Çekmece ve karartması | 60 |
| Modal ve karartması | 70 |
| Bildirim (toast) | 80 |

Bu tabloda olmayan z-index kullanılmaz (`z-[999]` yasak).

---

## 7. Sayfa iskeleti

Her sayfa aynı iskeletle kurulur:

```
┌──────────────────────────────────────────┐
│ Üst şerit (36 px) — kargo, iletişim       │  sayfayla kayar
├──────────────────────────────────────────┤
│ Header (72 px · mobil 60 px)              │  sticky, kaydırınca gizlenir
├──────────────────────────────────────────┤
│ Breadcrumb (katalog ve ürün sayfaları)    │
│ Sayfa içeriği — bölümler                  │
├──────────────────────────────────────────┤
│ Footer (koyu mavi, tam genişlik)          │
└──────────────────────────────────────────┘
```

### Header
- Masaüstü (≥ 1024 px), soldan sağa: logo · ana menü · arama kutusu · tema · favoriler · hesap · sepet.
- Mobil: sol menü ikonu · ortada logo · sağda arama ikonu ve sepet. Menü soldan çekmece olarak, arama header'ın altında tam genişlikte bir alan olarak açılır.
- Header `sticky top-0` ve 1 px alt çizgilidir. Gizlenme davranışı `motion.md`'dedir.
- Arama masaüstünde her zaman görünür; mobilde tek dokunuşla açılır.

### Breadcrumb
- Katalog, ürün detayı ve rehber yazılarında header'ın hemen altında, 20 px üst boşlukla.
- Mobilde tek satırdır; taşarsa baştan kısaltılır ("… / Erkek / Ürün adı").
- Ana sayfada, sepette ve ödemede yoktur.

### Bölüm başlığı
Her bölüm aynı kalıpla açılır:

```
Üst etiket (Mono)                          Tümünü gör
Bölüm başlığı (H2)
```

- Solda `eyebrow` + `h2`, sağda metin linki; tabanları hizalı.
- Başlık ile içerik arasında 40 px.
- Bölümler arasında tam genişlikte 1 px çizgi bulunur.

### Footer
- Masaüstünde 4 sütun: marka ve kısa açıklama · Alışveriş · Kurumsal · Yardım ve yasal. Altında telif, şirket bilgileri ve kart türleri satırı.
- Mobilde alt alta dizilir; bağlantı grupları açılıp kapanan bölümlere dönüşür. Marka satırı ve telif satırı her zaman açıktır.

### Sabit (sticky) öğeler
Sitede yalnızca şu öğeler sabittir:

| Öğe | Nerede | Konum |
|---|---|---|
| Header | Her sayfa | `top-0` |
| Filtre paneli | Listeleme (masaüstü) | `top-(--sticky-top)` |
| Karar alanı | Ürün detayı (masaüstü) | `top-(--sticky-top)` |
| Sipariş özeti | Sepet ve ödeme (masaüstü) | `top-(--sticky-top)` |
| Fiyat şeridi | Ürün detayı (mobil) | `fixed bottom-0` |

- `--sticky-top` = header yüksekliği + 24 px. Header gizlense de değişmez; sabit öğeler zıplamaz.
- Sabit bir öğe ekrandan uzunsa sabit olmaz, normal akar. İstisna: listeleme sayfasındaki filtre paneli sabit kalır ve kendi içinde kayar (`max-h-[calc(100dvh-var(--sticky-top)-24px)] overflow-y-auto overscroll-contain`).
- Mobil fiyat şeridi iPhone'ların alt çizgi alanını hesaba katar: `pb-[max(12px,env(safe-area-inset-bottom))]`. Sayfanın altına şerit yüksekliği kadar boşluk bırakılır ki son içerik şeridin altında kalmasın.

---

## 8. Sayfa türleri

Sitedeki her sayfa dört moddan birine aittir. Yeni bir sayfa yapılırken önce modu belirlenir, iskelet oradan gelir.

| Mod | Karakter | Sayfalar |
|---|---|---|
| **Katalog** | Yoğun, düzenli, hızlı taranır | Esanslar, arama sonuçları, outlet, indirimdekiler, favoriler, yorumlar |
| **Galeri** | Geniş, görsel ağırlıklı, sakin | Yeni gelenler, seçkiler |
| **Karışık** | Üstte karar alanı, altta derinlik | Ürün detayı |
| **Okuma** | Tek sütun metin | Rehber, blog, karışım oranları, kalite sınıfları, kurumsal ve yasal sayfalar |
| **İşlem** | Form ve özet | Sepet, ödeme, üyelik, hesabım, iletişim |

**Ana sayfa** galeri ve katalog bölümlerinin karışımıdır. Bölüm sırası sayfa tasarlanırken belirlenir; tek kural: **galeri ve katalog bölümleri sırayla gelir, iki yoğun (katalog) bölüm art arda gelmez.** Giriş bölümü her zaman ilk, güven bandı her zaman footer'dan önceki son bölümlerden biridir.

---

## 9. Yerleşimler

### Listeleme (katalog modu)

```
Breadcrumb
Üst etiket + H1                                Kısa açıklama
┌──────────┬───────────────────────────────────────────┐
│ Filtre   │ 128 sonuç · [çipler] · Temizle   Sırala ▾ ▦ ☰ │
│ paneli   ├───────────────────────────────────────────┤
│ 280 px   │ [kart] [kart] [kart]                       │
│ sabit    │ [kart] [kart] [kart]                       │
│          │        1 2 3 … 11  Sonraki                 │
└──────────┴───────────────────────────────────────────┘
```

- Filtre paneli masaüstünde solda, **280 px**, sabit. Panel ile sonuçlar arasında 48 px. Mobil ve tablette "Filtrele" butonuyla soldan açılan çekmecedir.
- Araç satırı tek satırdır; sığmazsa alt satıra kayar. Altında 1 px çizgi ve 24 px boşluk.
- Izgara görünümü: mobil **2**, tablet **2**, masaüstü **3**, geniş ekran (`xl:`, 1280 px ve üstü) **4** sütun. Sayfa başına 24 ürün; 2, 3 ve 4 sütunda satırlar tam dolar.
- Liste görünümü (her ürün bir satır):

```
[80 px görsel] Ürün adı                    DELUX · Erkek    30 gr  1.090,00 ₺   İncele
               Muadil bilgisi
```

  Mobilde kalite, fiyat ve link adın altına iner.
- Altta ortada numaralı sayfalama. "Daha fazla göster" kullanılmaz.
- **Sonuç bulunamadı:** sonuç alanının ortasında H3 başlık, tek cümle açıklama, "Filtreleri temizle" butonu; altında 96 px boşlukla "Öne çıkan esanslar" bölümü.

### Galeri bölümü

- 1280 px'lik kabın içinde durur.
- 3–4 ürün; kartlar çizgisizdir, görsel 4:5, bilgi görselin altında 16 px boşlukla.
- İlk ürün iki kat büyük olabilir: masaüstünde 12 sütunda ilk ürün 6, diğerleri 3'er sütun.
- Mobilde 2 sütun; ilk ürün tam genişlik.
- Bölüm adı ve tek cümlelik açıklamayla açılır. Bir sayfada en fazla 8–12 ürün.

### Ürün detayı (karışık mod)

```
Breadcrumb
┌──────────────────────────┬────────────────────┐
│ Görsel (4:5)             │ Karar alanı (sabit) │
│ 7 sütun                  │ 5 sütun             │
│ [küçük görseller ×4]     │                     │
└──────────────────────────┴────────────────────┘
─────────────────────────────────────────────────
01 Notalar          │ içerik (8 sütun)
─────────────────────────────────────────────────
02 Teknik bilgiler  │ …
03 Belgeler         │ …
04 Yorumlar         │ …
─────────────────────────────────────────────────
05 Benzer esanslar   (4 sütunlu ızgara)
```

- Üstte görsel **7**, karar alanı **5** sütun (masaüstü). Karar alanı sabittir.
- Mobilde görsel kenardan kenara ve üstte; altında karar alanı; altta sabit fiyat şeridi.
- Alt bölümlerin sırası sabittir: Notalar, Teknik bilgiler, Belgeler, Yorumlar, Benzer esanslar. Her bölümde başlık **4**, içerik **8** sütun; bölümler arasında 1 px çizgi ve 72 px boşluk.
- Mobilde alt bölümler açılıp kapanan bölümlere dönüşür; Notalar açık, diğerleri kapalı gelir.
- Benzer esanslar: masaüstü 4, tablet 2, mobil 2 sütun.

### Okuma (rehber, blog, kurumsal)

- Tek sütun, ortalanmış. Metin `max-w-prose`; görsel ve tablolar `max-w-media` (880 px).
- Başlık bloğu (üst etiket, H1, tarih) ile metin arasında 48 px.
- Makale sonunda ilgili esanslar küçük ürün satırları olarak, ardından ilgili yazılar.

### İşlem (sepet, ödeme)

```
H1 Sepetim
┌──────────────────────────┬────────────────────┐
│ Ürünler / Form           │ Sipariş özeti       │
│ 7 sütun                  │ 5 sütun, sabit      │
└──────────────────────────┴────────────────────┘
```

- Solda ürün listesi veya form (**7** sütun), sağda sabit sipariş özeti (**5** sütun).
- Mobilde sipariş özeti en üstte, kapalı bir kutu olarak durur ("Sipariş özeti · 2.540,00 ₺ ▾"); ödeme butonu en altta.
- Ödeme adımlarında header sadeleşir: yalnızca logo ve "Güvenli ödeme" bilgisi; menü ve arama gizlenir.

### Formlar (üyelik, adres, iletişim, yorum)

- Tek sütun, en fazla **480 px** (`max-w-form`).
- Etiket her zaman alanın üstünde, 8 px boşlukla. Alanlar arasında 20 px.
- İki kısa alan (ad–soyad, il–ilçe) tablet ve üstünde yan yana olabilir; mobilde alt alta.
- Gönder butonu formun altında, 32 px boşlukla; mobilde tam genişlik.

---

## 10. Mobil ve dokunma

- Dokunulabilir her alan en az **44 × 44 px**'tir. Görünen ikon küçük olsa da dokunma alanı 44 px'tir.
- Yan yana dokunulabilir öğeler arasında en az 8 px boşluk vardır.
- Geniş tablolar (teknik bilgiler, karışım oranları) kendi kutusunda yatay kayar: `overflow-x-auto`. Sayfa yatay kaymaz.
- Mobilde yatay kayan ürün şeritleri kullanılmaz; ürünler ızgarada durur.
- Sayfanın hiçbir genişlikte yatay kaydırma çubuğu oluşmaz.

---

## 11. Token tanımı

```css
/* app/globals.css */
@theme {
  /* Kap genişlikleri */
  --container-site: 80rem;   /* 1280 px → max-w-site */
  --container-media: 55rem;  /* 880 px  → max-w-media */
  --container-form: 30rem;   /* 480 px  → max-w-form */

  /* Köşe: hepsi kapalı, yalnızca daire */
  --radius-*: initial;
  --radius-full: 9999px;

  /* Gölge: hepsi kapalı, yalnızca açılır katmanlar */
  --shadow-*: initial;
  --shadow-popover: 0 12px 32px rgb(16 24 40 / 0.08), 0 2px 6px rgb(16 24 40 / 0.04);
}

:root {
  --topbar-h: 36px;
  --header-h: 60px;
  --sticky-top: calc(var(--header-h) + 24px);
}

@media (width >= 64rem) {
  :root { --header-h: 72px; }
}

@utility site-container {
  width: 100%;
  max-width: var(--container-site);
  margin-inline: auto;
  padding-inline: 1.25rem;                          /* 20 px */
  @media (width >= 48rem) { padding-inline: 2rem; } /* 32 px */
}

@utility section-y {
  padding-block: 4rem;                              /* 64 px */
  @media (width >= 64rem) { padding-block: 6rem; }  /* 96 px */
}
```

Koyu temada `shadow-popover` aynı kalır; açılır katmanlar koyu temada ayrıca `border-line` ile ayrılır.

---

## Yapılmayacaklar (özet)

- Keyfi boşluk ve genişlik (`p-[18px]`, `max-w-[1100px]`); listede olmayan boşluk (28, 36, 56 px…)
- 1280 px'lik kabın dışına taşan içerik (mobil ürün görseli hariç)
- Yuvarlak köşe (`rounded-*`, daire hariç), kalın çizgi (`border-2`), gölge (açılır katmanlar hariç)
- Gradyan, `backdrop-blur`, iç gölge
- Tabloda olmayan z-index
- Tabloda olmayan sabit (sticky/fixed) öğe
- Mobilde yatay kayan ürün şeritleri; sayfada yatay kaydırma
- 44 px'ten küçük dokunma alanı
- Kardeş öğeler arasında `gap` yerine tek tek margin; negatif margin

## Kontrol listesi

Yeni bir sayfa veya bölüm bitince:

- [ ] Sayfanın modu belli ve iskelet o moda uygun.
- [ ] İçerik `site-container` içinde; bölümler `section-y` ile ayrılmış.
- [ ] Bütün boşluklar listedeki değerlerden; anlamına uygun seçilmiş.
- [ ] Sayfa yerleşimi 4 / 8 / 12 sütunlu ızgaraya oturuyor.
- [ ] Köşeler keskin, çizgiler 1 px, gölge yalnızca açılır katmanlarda.
- [ ] Görseller doğru oranda ve yüklenirken sayfa kaymıyor.
- [ ] Mobil, tablet ve masaüstünde ayrı ayrı kontrol edildi; yatay kaydırma yok.
- [ ] Dokunma alanları en az 44 px.
- [ ] Sabit öğeler yalnızca tablodakiler ve header'la çakışmıyor.
