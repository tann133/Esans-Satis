# Hareket ve animasyon kuralları — Esans Satış

Bu dosya sitedeki tüm hareketleri belirler: süreler, eğriler, hangi durumda ne hareket eder, ne hareket etmez, hangi araçla yapılır.

Bu dosyada yer almayanlar:
- Renkler (hover rengi, overlay rengi…) → `colors.md`
- Boşluk, katman sırası (z-index), header ve çekmece ölçüleri → `layout.md`
- Bileşenlerin yapısı → `components.md`

---

## Temel ilke

Hareket neredeyse görünmezdir. **Yalnızca bir şeyin değiştiğini anlatmak için** kullanılır; süs, gösteri veya dikkat çekme aracı değildir. Site sakin ve kendinden emindir; hiçbir şey zıplamaz, sekmez, uçmaz.

Bir hareket eklemeden önce sorulacak soru: **"Bu hareket olmasa kullanıcı neyin değiştiğini anlamakta zorlanır mı?"** Cevap hayırsa hareket eklenmez.

---

## 1. Genel kurallar

- **Kısa mesafe.** Kayma en fazla 8 px'tir. Tek istisna kenardan gelen çekmecelerdir (bkz. bölüm 4).
- **Ağırlık opaklıkta.** Bir öğe belirirken veya kaybolurken ana hareket görünürlüktür; konum değişimi onu yalnızca destekler.
- **Yalnızca `opacity` ve `transform` canlandırılır.** `width`, `height`, `top`, `left`, `margin`, `padding` canlandırılmaz. Tek istisna akordeon panelinin yüksekliğidir.
- **Renk geçişleri serbesttir:** `color`, `background-color`, `border-color`, `fill`, `stroke`, `text-decoration-color`.
- **Kapanış açılıştan hızlıdır.** Kullanıcı bir şeyi kapattığında beklememelidir (bkz. bölüm 2).
- **Hover efektleri yalnızca fareli cihazlarda çalışır.** Tailwind v4'ün `hover:` varyantı bunu kendiliğinden sağlar; dokunmatik ekranda hover durumu takılı kalmaz.
- **Sitede kullanıcıya açık bir "animasyonları kapat" ayarı yoktur.** Hareketler zaten en aza indirilmiştir. Cihazın "hareketi azalt" ayarına ise uyulur (bkz. bölüm 7).

---

## 2. Süre ve eğri

Yalnızca aşağıdaki süreler kullanılır:

| Ad | Açılış | Kapanış | Kullanım |
|---|---|---|---|
| Hızlı | 150 ms | 100 ms | Hover, renk geçişi, seçim, açılır menü, bildirim içeriği değişimi |
| Kısa | 200 ms | 150 ms | Modal, bildirim, header gizlenme |
| Orta | 250 ms | 175 ms | Akordeon, filtre grupları, arka plan karartması |
| Yavaş | 300 ms | 200 ms | Çekmece, ürün görselinin yüklenince belirmesi |

İki eğri vardır:

| Eğri | Değer | Kullanım |
|---|---|---|
| `ease-enter` | `cubic-bezier(0.2, 0, 0, 1)` | Açılış, belirme, hover. Hızlı başlar, yumuşak durur |
| `ease-exit` | `cubic-bezier(0.4, 0, 1, 1)` | Kapanış, kaybolma. Yumuşak başlar, hızlı biter |

- Zıplayan, esneyen veya hedefi aşıp geri dönen eğri (`spring`, `bounce`, `elastic`, `back`) kullanılmaz.
- `linear` yalnızca dönen yükleniyor göstergesinde kullanılır.
- Listede olmayan süre kullanılmaz: `duration-500`, `duration-700`, `duration-[400ms]` yasaktır.

```css
/* app/globals.css */
@theme {
  --ease-*: initial;
  --ease-enter: cubic-bezier(0.2, 0, 0, 1);
  --ease-exit: cubic-bezier(0.4, 0, 1, 1);
  --ease-linear: linear;
}
```

```tsx
// ✓
<a className="text-primary transition-colors duration-150 ease-enter hover:text-primary-hover">İncele</a>

// ✗
<a className="transition-all duration-500 ease-in-out hover:scale-105">İncele</a>
```

`transition-all` kullanılmaz; hangi özelliğin değiştiği her zaman açıkça yazılır (`transition-colors`, `transition-opacity`, `transition-[opacity,transform]`).

---

## 3. Araçlar

- **Önce CSS geçişleri.** Bütün hareketler CSS `transition` ile yapılır.
- **Base UI'ın durum nitelikleri kullanılır.** Base UI bileşenleri açılış ve kapanış anlarında `data-starting-style` ve `data-ending-style` niteliklerini ekler, açıkken `data-open`, kapalıyken `data-closed` taşır. Çekmece, modal, açılır menü, bildirim ve akordeon geçişleri bunlarla, yalnızca CSS ile yapılır.
- **Motion (Framer Motion) kütüphanesi kullanılmaz.** Bu dosyadaki hiçbir hareket onu gerektirmez. İleride gerçekten gerekirse önce sorulur.
- **CSS `@keyframes` yalnızca dönen yükleniyor göstergesi için** kullanılır.
- Hareket için JavaScript ile stil değiştirilmez (`element.style.transform = …`). Tek istisna header'ın kaydırma yönünü izleyen kanca; o da yalnızca bir nitelik değiştirir, geçişi CSS yapar.

```tsx
// ✓ Base UI + CSS geçişi
<Popover.Popup
  className="transition-[opacity,transform] duration-150 ease-enter
             data-[starting-style]:opacity-0 data-[starting-style]:-translate-y-1
             data-[ending-style]:opacity-0 data-[ending-style]:duration-100 data-[ending-style]:ease-exit"
>

// ✗ ayrı animasyon kütüphanesi
<motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} />
```

---

## 4. Durumlara göre hareketler

### Etkileşim

| Durum | Hareket |
|---|---|
| Buton, link, menü öğesi hover | Renk ve zemin geçişi · Hızlı |
| Ürün kartı hover | Kart kenarlığı bir ton koyulaşır (`line` → `line-strong`) · Hızlı. Başka hiçbir şey hareket etmez: görsel büyümez, gölge belirmez, kart yükselmez |
| Satır, döşeme, filtre seçeneği hover | Zemin `surface-subtle`'a geçer · Hızlı |
| Odak halkası | **Anında**, animasyonsuz. Odak her zaman hemen görünmelidir |
| Seçim (gramaj, filtre çipi, sekme, görünüm düğmesi) | Kenarlık, yazı ve zemin rengi geçişi · Hızlı |
| Seçime bağlı değer (gramaj seçilince fiyat) | **Anında** değişir. Rakamlar sayarak artmaz, kayarak gelmez |
| Favori | Kalbin dolması ve renk geçişi · Hızlı. Büyüme, zıplama, parçacık efekti yok. Ardından bildirim (aşağıda) |

### Sepete ekle

Sepete ekleyince sepet çekmecesi **açılmaz**; kullanıcı bulunduğu sayfada kalır.

1. Kullanıcı "Sepete ekle"ye basar.
2. İstek sürerken butonun içinde yazının yerine küçük bir dönen gösterge belirir. **Buton genişliği değişmez.**
3. İstek başarılı olunca buton 1,5 saniye boyunca "✓ Eklendi" yazar (yazı değişimi · Hızlı opaklık geçişi), sonra "Sepete ekle"ye döner.
4. Header'daki sepet sayısı anında güncellenir.
5. Ekran okuyucuya `aria-live="polite"` ile "Ürün sepetinize eklendi." duyurulur.
6. Hata olursa buton eski haline döner ve hata mesajı butonun altında belirir. Buton sallanmaz, titremez.

### Açılan ve kapanan katmanlar

| Katman | Açılış | Kapanış |
|---|---|---|
| Açılır menü, arama önerileri, sıralama listesi | Görünürlük + tetikleyiciye doğru 4 px kayma · Hızlı | Görünürlük · 100 ms |
| Akordeon, filtre grupları | Panel yüksekliği · Orta. Ok ikonu 180° döner · Orta | Aynı, 175 ms |
| Çekmece (mini sepet sağdan, mobil menü ve filtre soldan) | Kenardan tam kayarak gelir · Yavaş | Kenara kayarak gider · 200 ms |
| Arka plan karartması (çekmece ve modal) | Görünürlük · Orta | Görünürlük · 175 ms |
| Modal | Görünürlük + %98'den %100'e büyüme · Kısa | Görünürlük · 150 ms |
| Bildirim (toast) | Alttan 8 px kayarak belirir · Kısa | Görünürlük · 150 ms |

- Bildirim 4 saniye sonra kendiliğinden kapanır; üzerine gelince veya odaklanınca bekler. Aynı anda en fazla bir bildirim görünür; yenisi gelince eskisi kapanır.
- Akordeonda yükseklik, Base UI'ın verdiği `--accordion-panel-height` değişkeniyle canlandırılır.

```tsx
// ✓ Çekmece (sağdan)
<Drawer.Popup
  className="transition-transform duration-300 ease-enter
             data-[starting-style]:translate-x-full
             data-[ending-style]:translate-x-full data-[ending-style]:duration-200 data-[ending-style]:ease-exit"
/>

// ✓ Akordeon paneli
<Accordion.Panel
  className="h-[var(--accordion-panel-height)] overflow-hidden transition-[height] duration-250 ease-enter
             data-[starting-style]:h-0 data-[ending-style]:h-0 data-[ending-style]:duration-175"
/>
```

### Header

Header aşağı kaydırınca gizlenir, yukarı kaydırınca geri gelir.

- Sayfanın ilk 80 px'inde header her zaman görünür.
- Aşağı yönde 8 px'ten fazla kaydırılınca header yukarı kayarak gizlenir (`-translate-y-full`) · Kısa, `ease-exit`.
- Yukarı yönde 8 px'ten fazla kaydırılınca geri gelir · Kısa, `ease-enter`.
- Üst şerit (kargo, iletişim) sayfanın en üstünde kalır, header'la birlikte geri gelmez.
- Header şu durumlarda **gizlenmez**: bir çekmece, menü veya arama önerileri açıkken; header'ın içinde klavye odağı varken.
- Mobil ürün sayfasındaki alttaki sabit fiyat şeridi kaydırmadan etkilenmez; her zaman görünür.
- Kaydırma yönü bir kancayla izlenir (`useScrollDirection`); kanca yalnızca header'a `data-hidden` niteliği ekler, geçiş CSS ile yapılır. Kaydırma dinleyicisi `passive` olarak eklenir.

```tsx
// ✓
<header
  data-hidden={hidden || undefined}
  className="sticky top-0 transition-transform duration-200 ease-enter
             data-[hidden]:-translate-y-full data-[hidden]:ease-exit"
>
```

### Yükleme ve veri

| Durum | Hareket |
|---|---|
| Sayfa veya bölüm yükleniyor | Sabit `skeleton` blokları. **Parlama, dalga, nabız (pulse) yok** |
| İçerik geldi | Blokların yerine içerik · Hızlı opaklık geçişi |
| Ürün görseli yüklendi | Görünürlük 0'dan 1'e · Yavaş. Görsel aniden belirmez. Önceden önbellekte olan görselde geçiş yapılmaz |
| Filtre veya sıralama değişti | Eski sonuçlar yeni sonuçlar gelene kadar soluklaşır (`opacity-50`) · Hızlı; sonra yenileri yerine geçer. Kartlar yer değiştirirken canlanmaz, sırayla belirmez |
| Form gönderiliyor | Butonda dönen gösterge (`ease-linear`, 0,8 sn tur). Buton genişliği değişmez, buton pasif görünüme geçmez |

```tsx
// ✓ Filtre uygulanırken
const [isPending, startTransition] = useTransition();
<div className={cn("transition-opacity duration-150 ease-enter", isPending && "opacity-50")}>…</div>

// ✗ Skeleton'da nabız
<div className="animate-pulse bg-skeleton" />
```

### Hareket etmeyenler

Aşağıdakiler **anında** değişir, hiçbir geçiş kullanılmaz:

- Sayfa geçişleri (bir sayfadan diğerine)
- Izgara ve liste görünümü arasında geçiş
- Tema değişimi (açık ↔ koyu; `next-themes` içinde `disableTransitionOnChange`)
- Sayfa içi bağlantıyla kaydırma (`#yorumlar`); `scroll-behavior: smooth` kullanılmaz
- Sekme içeriğinin değişmesi
- Sayı, fiyat ve sayaç değişimleri
- Odak halkası

### Görsel kaydırıcı (ürün görselleri)

- Kaydırma parmakla ve sürüklemeyle, cihazın doğal hızında olur.
- **Otomatik kayma yoktur.**
- Görsel göstergesi (çizgiler) · Hızlı renk geçişi.
- Masaüstünde küçük görsellere tıklayınca ana görsel **anında** değişir.

---

## 5. Sayfa kayarken

Sayfa kaydırıldığında hiçbir içerik belirmez, kaymaz, büyümez veya döner. **Bu kural galeri bölümleri ve ana sayfa için de geçerlidir.**

- Kaydırmaya bağlı belirme (`IntersectionObserver` ile fade-in, "reveal" efektleri) yok
- Parallax yok
- Kaydırmayı yumuşatan veya yavaşlatan kütüphane (Lenis, Locomotive Scroll) yok
- Kaydırma ilerleme çubuğu yok
- Sabit (sticky) öğeler yalnızca `layout.md`'de tanımlı olanlardır: header, filtre paneli, ürün detayında karar alanı, mobil fiyat şeridi

---

## 6. Yasaklar

- Zıplama, esneme, sekme eğrileri (`spring`, `bounce`, `elastic`)
- `transition-all`; listede olmayan süreler (`duration-500`, `duration-[400ms]`)
- Hover'da büyüyen kart veya görsel, hover'da beliren gölge, hover'da yükselen kart
- Sayfa kayarken beliren içerik, parallax, yumuşak kaydırma kütüphaneleri
- Otomatik oynayan slider, kayan yazı bandı (marquee)
- Sayıların sayarak artması, geri sayım sayacı
- `animate-pulse`, `animate-bounce`, `animate-ping`; parlayan (shimmer) skeleton
- Animasyonlu gradyan, imleci takip eden efektler, imleç değiştirme
- Sayfa açılırken sırayla beliren giriş bölümü veya kartlar
- Lottie animasyonları, konfeti, parçacık efekti, dönen veya hareket eden logo
- Hata durumunda sallanan buton veya form
- Motion (Framer Motion), GSAP ve benzeri animasyon kütüphaneleri
- Sitede kullanıcıya açık animasyon ayarı

---

## 7. Hareketi azalt (erişilebilirlik)

Kullanıcı cihazında "hareketi azalt" ayarını açtıysa bütün geçişler anında olur. Bu bir site ayarı değil, cihaz ayarıdır; sitede ek bir düğme bulunmaz.

```css
/* app/globals.css */
@layer base {
  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after {
      transition-duration: 0.01ms !important;
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
    }
  }
}
```

- Bu durumda da durum değişiklikleri (seçim, sepete ekleme, bildirim) görsel olarak belli olur; yalnızca geçiş süresi sıfırlanır.
- Dönen yükleniyor göstergesi dönmeyi bırakır; yerine butonda "Ekleniyor…" yazısı gösterilir.

---

## Kontrol listesi

Yeni bir bileşen veya sayfa bitince:

- [ ] Her hareketin bir amacı var: neyin değiştiğini anlatıyor.
- [ ] Yalnızca `opacity`, `transform` ve renkler canlanıyor (akordeon yüksekliği hariç).
- [ ] Süreler tablodaki değerlerden; kapanış açılıştan hızlı.
- [ ] `transition-all` ve yasaklı eğri yok.
- [ ] Odak halkası anında görünüyor.
- [ ] Sayfa kayarken hiçbir şey beliremiyor veya hareket etmiyor.
- [ ] Fiyat ve sayılar anında değişiyor.
- [ ] Açılır katmanlar Base UI durum nitelikleriyle, CSS ile canlanıyor.
- [ ] "Hareketi azalt" açıkken her şey anında oluyor ve yine anlaşılıyor.
