# Site kapsamı — Esans Satış

Bu dosya sitede **nelerin olacağını** belirler: sayfalar, bölümler, özellikler ve bileşenler. Nasıl görüneceklerini diğer rule dosyaları (`typography.md`, `colors.md`, `layout.md`, `motion.md`) belirler.

**Nasıl onaylanır**
- Her maddenin başında bir kutu var. Olacaksa `[x]` yap, olmayacaksa satırı sil, sonraya kalacaksa sonuna `→ sonra` yaz.
- `(sen)` = senin istediğin veya daha önce söylediğin. `(öneri)` = benim önerim.
- **Karar** ile başlayan maddeler seçenekli sorulardır; birini seç, diğerlerini sil.
- Onaylanan hali Claude Code için kesin kapsamdır: listede olmayan bir özellik eklenmez, önce sorulur.

---

## 1. Site haritası

**Mağaza**
- [ x] Ana sayfa (sen)
- [x ] Esanslar — tüm katalog, filtreli (sen)
- [ x] Kategori sayfaları: Parfüm esansı, Kolonya esansı, Oda kokusu esansı (sen)
- [x ] Yeni çıkan esanslar (sen)
- [ x] Son eklenen esanslar (sen)
- [ x] İndirimdekiler (sen)
- [ x] Outlet (sen)
- [ x] Ürün detayı (sen)
- [ x] Arama sonuçları (sen)
- [ x] Nota sayfaları — ör. `/nota/bergamot`: o notayı içeren esanslar ve notanın kısa tanıtımı (öneri · SEO için çok değerli)
- [x ] Koku profili sayfaları — ör. `/koku-profili/odunsu` (öneri)
- [x ] Parfüm markası sayfaları — ör. "Tom Ford muadilleri" (öneri · muadil adı kararına bağlı, bkz. bölüm 16)
- [ x] Esans firması sayfaları — ör. "IFF esansları" (öneri)

**İçerik**
- [ x] Haberler ve rehber ana sayfası (sen)
- [ x] Yazı detayı (sen)
- [ x] Kalite sınıfları sayfası — her kalitenin ne anlama geldiği (öneri)
- [x ] Karışım hesaplayıcı (öneri · bkz. bölüm 11)
- [ x] Sıkça sorulan sorular (öneri)

**Alışveriş ve hesap**
- [x ] Sepet (sen)
- [x ] Ödeme (sen)
- [ x] Sipariş onayı (sen)
- [ x] Giriş ve kayıt (sen)
- [ x] Hesabım (sen)
- [ x] Favoriler (sen)
- [x ] Sipariş takibi — üye olmadan, sipariş numarası ve telefonla (öneri)

**Kurumsal ve iletişim**
- [x ] İletişim (sen)
- [ x] Hakkımızda (sen)
- [ x] Yorumlar sayfası — tüm ürün yorumları (sen)
- [x ] Toptan ve kurumsal satış — büyük gramaj ve düzenli alım için teklif formu (öneri)

**Yasal**
- [ x] Mesafeli satış sözleşmesi, ön bilgilendirme formu (sen)
- [ x] İade ve değişim, kargo ve teslimat (sen)
- [ x] KVKK aydınlatma metni, çerez politikası (sen)
- [ x] Ticari ileti onayı metni (öneri · e-posta/SMS bülteni olacaksa İYS kaydı ve onay metni gerekir)

---

## 2. Her sayfada olan parçalar

- [x ] **Duyuru barı** — en üstte, tek mesaj, kapatılabilir; kampanya ve önemli duyurular için. Admin panelinden yönetilir (sen)
- [ x] **Üst şerit** — güven cümleleri (%100 saf · 2 iş gününde kargoda…) ve sağda iletişim, sipariş takibi linkleri (sen)
- [x ] **Header** — logo, menü, arama, tema, favoriler, hesap, sepet (sen)
- [x ] **Anlık arama önerileri** — yazarken esans, parfüm, nota, kod ve firma önerileri (öneri)
- [ x] **Mini sepet** — sepet ikonuna tıklayınca sağdan açılan çekmece (öneri)
- [ x] **Footer** — bağlantılar, iletişim bilgileri, şirket bilgileri, kart türleri (sen)
- [ x] **Çerez bildirimi** — alt köşede sakin şerit, "Reddet" ve "Kabul et" eşit (öneri · yasal gereklilik)
- **Karar — duyuru barı ve üst şerit birlikte üç katman ediyor (duyuru + şerit + header). Önerim:**
  - [ x] Masaüstünde ikisi de görünür; mobilde yalnızca duyuru barı, güven cümleleri footer'a ve ürün sayfasına iner (öneri)
  - [x ] Her ekranda ikisi de görünür
  - [ ]x Duyuru yokken duyuru barı hiç görünmez, varken üst şeridin yerine geçer

---

## 3. Bir esansın bilgileri

| Bilgi | Örnek | |
|---|---|---|
| Ürün adı | Jumpman Man Elixir, Ultra Love | [ ] (sen) |
| Muadil olduğu parfüm (marka + ad) | Tom Ford Bitter Peach | [ ] (sen) |
| Esans kodu | B4352, 1312942 | [ ] (sen) |
| Esans firması | IFF, Givaudan, MG Gülçiçek, EPS Fragrance | [ ] (sen) |
| Kalite | TOP, DELUX, FORTE, EG, TT, Medium price, High price | [ ] (sen) |
| Kategori | Parfüm, kolonya, oda kokusu | [ ] (sen) |
| Cinsiyet | Kadın, erkek, unisex | [ ] (sen) |
| Koku profili | Odunsu, baharatlı | [ ] (sen) |
| Notalar (üst, kalp, alt) | Bergamot, lavanta, sedir | [ ] (sen) |
| Parfümör | — | [ ] (sen) |
| Mevsim | İlkbahar, yaz, sonbahar, kış | [ ] (sen) |
| Gündüz / gece kullanımı | Gece | [ ] (öneri) |
| Gramajlı fiyatlar | 30, 50, 100, 250 gr… | [ ] (sen) |
| Stok durumu (gramaj bazında) | Stokta yok | [ ] (sen) |
| Belgeler | IFRA, MSDS, COA, alerjen | [ ] (sen) |
| Görsel | — | [ ] (sen) |
| Menşei | — | [ ] (önceki konuşma) |
| Muadil parfümün çıkış yılı | 2024 | [ ] (öneri · "yeni çıkan" listesi için gerekli) |
| Kısa açıklama (1–2 cümle) | "Odunsu ve baharatlı notalarıyla…" | [ ] (öneri) |

- **Karar — kalite adlarının yazımı:**
  - [ x] Kısaltmalar büyük harf (TOP, DELUX, FORTE, EG, TT), kelimeler cümle düzeninde (Medium price, High price) (öneri)
  - [ x] Hepsi firmanın yazdığı gibi
- **Karar — gramajlar:**
  - [ x] Her esansta aynı sabit liste: 30, 50, 100, 250, 500, 1000 gr
  - [ x] Her esansın kendi gramaj listesi olabilir (ör. bazısında 1000 gr yok) (öneri)

---

## 4. Esans listeleri

- [x ] **Yeni çıkan esanslar** — piyasaya yeni çıkan parfümlerin muadilleri; muadil parfümün çıkış tarihine göre (sen)
- [x ] **Son eklenen esanslar** — kataloğa en son eklenen esanslar; ekleme tarihine göre (sen)
- [ x] **Benzer esanslar** — ürün detayında; aynı koku profili ve ortak notalara göre (sen)
- [ x] **İndirimdekiler** (sen)
- [x ] **Outlet** (sen)
- [x ] **Genel beğenisi yüksek**, **Yüksek performanslı** ve diğer seçkiler (sen)
- [ x] **Son baktıklarınız** — ürün detayında ve ana sayfada; tarayıcıda tutulur (öneri)
- [ x] **Aynı parfümün diğer muadilleri** — aynı parfümün farklı firma veya kalitedeki esansları yan yana (öneri · kullanıcı kaliteleri kıyaslayabilir)
- [x ] **Mevsimin esansları** — mevsim bilgisine göre otomatik seçki (öneri)

---

## 5. Ürün detay sayfası

**Üst bölüm (karar alanı)**
- [x ] Görsel ve küçük görseller (sen)
- [x ] Kategori · kalite · cinsiyet etiketi (sen)
- [ x] Ürün adı ve muadil bilgisi (sen)
- [x ] Puan ve yorum sayısı (sen)
- [ x] Gramaj seçici, her gramajın fiyatı, gram başı fiyat (sen)
- [ x] Sepete ekle ve favori (sen)
- [ x] Stokta yoksa: "Gelince haber ver" (sen · bkz. bölüm 7)
- [ x] Güven cümleleri: %100 saf, seyreltilmemiş · 2 iş gününde kargoda · iade koşulu (sen)
- [ x] Koku profili, öne çıkan notalar, mevsim (sen)
- [x ] "Bu esans hakkında soru sorun" — WhatsApp veya form (öneri · müşteri iletişimi)
- [x ] Paylaş — linki kopyala, WhatsApp (öneri)

**Alt bölümler (sırası sabit)**
- [ x] Notalar — üst, kalp, alt; görselli (sen)
- [ x] Teknik bilgiler — kod, firma, kalite, kategori, parfümör, menşei, mevsim (sen)
- [x ] Kullanım — bu kategori için önerilen karışım oranı ve rehber linki (öneri)
- [ x] Belgeler — IFRA, MSDS, COA, alerjen (sen)
- [ x] Yorumlar (sen)
- [ x] Aynı parfümün diğer muadilleri (öneri)
- [ x] Benzer esanslar (sen)
- [ x] Son baktıklarınız (öneri)

---

## 6. Katalog, arama ve filtre

**Filtreler**
- [ x] Kategori (sen)
- [ x] Cinsiyet (sen)
- [ x] Koku profili (sen)
- [x ] Notalar — grup içinde arama ile (sen)
- [x ] Parfüm markası — grup içinde arama ile (sen)
- [ x] Fiyat aralığı (sen)
- [ x] Seçkiler (Genel beğenisi yüksek, Yüksek performanslı…) (sen)
- [ x] Kalite (öneri)
- [ x] Esans firması (öneri)
- [ x] Mevsim (öneri)
- [ x] Yalnızca stokta olanlar (öneri)

**Liste**
- [x ] Izgara ve liste görünümü (önceki konuşma)
- [x ] Sıralama: Önerilen, Yeni çıkanlar, Son eklenenler, Fiyat, En çok değerlendirilen (önceki konuşma)
- [x ] Numaralı sayfalama ("Daha fazla göster" yok)

**Arama**
- [ x] Esans adı, muadil parfüm adı, marka, nota, kod ve firma ile arama (sen + öneri)
- [x ] Kod tam eşleşirse doğrudan ürün sayfasına git (öneri)
- [x ] Sonuç yoksa: "Aradığınız parfümün muadilini talep edin" (öneri · bkz. bölüm 7)
- **Karar — fiyat filtresi hangi gramaja göre çalışsın?**
  - [ x] 30 gr (kartta gösterilen fiyat) (öneri)
  - [ x] Kullanıcı gramajı seçsin

---

## 7. Talep ve takip

**Stok talebi** (sen)
- [x ] Stokta olmayan esans veya gramaj için "Gelince haber ver"
- [x ] Üye ise tek tıkla; üye değilse e-posta veya telefon ister
- [x ] Stok gelince e-posta veya SMS ile bildirim; mesajda doğrudan ürün linki
- [ ] Hesabım'da "Taleplerim" listesi: bekliyor / stoğa girdi (öneri)
- [ x] Admin'de talep listesi: en çok talep edilen esanslar (öneri · satın alma kararına yardım eder)

**Esans talebi** (öneri)
- [x ] Katalogda olmayan bir parfümün muadilini talep etme formu (parfüm adı, marka, iletişim)
- [x ] Muadil eklenince talep edenlere bildirim
- [x ] Yeni çıkan parfümler için hangi esansın getirileceğine karar vermeye yardım eder

---

## 8. Sepet ve ödeme

- [ x] Üye olmadan alışveriş (öneri · dönüşümü artırır)
- [ x] Ücretsiz kargo sınırı ve kalan tutar — sade bir satır ("Ücretsiz kargo için 240,00 ₺ kaldı") (öneri)
- [ x] Kupon kodu (öneri)
- [ x] Ödeme: kredi/banka kartı (sen)
- [ x] Ödeme: havale/EFT (öneri · Türkiye'de yaygın)
- [ x] Ödeme: kapıda ödeme (öneri)
- [ x] Taksit seçenekleri (öneri · ödeme sağlayıcıya bağlı)
- [ x] Fatura: bireysel veya kurumsal (vergi no, vergi dairesi) (öneri · toptan alıcılar için)
- [ x] Sipariş notu (öneri)
- [ x] Sipariş onayı sayfası: sipariş özeti, kargo süresi, iletişim (sen)

---

## 9. Üyelik ve hesap

- **Karar — giriş yöntemi:**
  - [x ] Telefon + SMS kodu (İleti Merkezi) (önceki konuşma)
  - [ x] E-posta + şifre
  - [ x] İkisi de
  - [ x] Google ile giriş (ek olarak)
- **Hesabım**
  - [x ] Siparişlerim — durum, kargo takip numarası, fatura (sen)
  - [ x] Tekrar sipariş ver — eski siparişi tek tıkla sepete ekle (öneri · düzenli alan müşteriler için çok değerli)
  - [ x] Favorilerim (sen)
  - [ x] Taleplerim — stok ve esans talepleri (sen)
  - [ x] Adreslerim (sen)
  - [ x] Yorumlarım (öneri)
  - [x ] Bildirim tercihleri — e-posta, SMS, bülten (öneri · İYS uyumu)
  - [ x] Hesabı silme (öneri · KVKK)

---

## 10. Müşteri iletişimi

Müşteri iletişimine çok önem veriliyor (sen). Önerilen kanallar:

- [ x] İletişim sayfası: form, telefon, e-posta, WhatsApp, adres, çalışma saatleri (sen)
- [x ] WhatsApp hattı — header'da veya üst şeritte görünür link (öneri)
- [ x] Sabit (yüzen) WhatsApp butonu (öneri · ama sade tasarıma aykırı olabilir; karar senin)
- [ x] Ürün sayfasında "Bu esans hakkında soru sorun" (öneri)
- [ x] Sıkça sorulan sorular (öneri)
- [x ] Sipariş sonrası bilgilendirme: sipariş alındı, kargoya verildi (takip numarasıyla), teslim edildi — e-posta ve SMS (öneri)
- [x ] Teslimattan birkaç gün sonra yorum isteği e-postası (öneri · yorum sayısını artırır)
- [x ] E-posta bülteni — yeni çıkan esanslar ve haberler (öneri · İYS onayı gerekir)

---

## 11. İçerik

- [ x] Haberler ve rehber alanı (sen)
  - [x ] Kategori: Parfüm hazırlama (sen)
  - [ x] Kategori: Parfüm haberleri (sen)
- [ x] Haberde bahsi geçen parfümün muadili varsa yazının içinde ürün kartı (öneri · yeni çıkan parfüm haberi → yeni çıkan esans)
- [x ] Yazının sonunda ilgili esanslar ve ilgili yazılar (öneri)
- [ x] Karışım hesaplayıcı — kategori, toplam miktar ve oran girilir; gereken esans ve alkol miktarı hesaplanır (öneri · kendi parfümünü yapan müşteri için güçlü bir araç)
- [ x] Nota sözlüğü — her notanın kısa açıklaması ve görseli; nota sayfalarıyla aynı (öneri)

---

## 12. Güven unsurları

**Güven cümleleri** (sen) — sade, her yerde aynı yazımla:
- [ x] %100 saf, seyreltilmemiş
- [ x] 2 iş gününde kargoda
- [x ] Güvenli ödeme
- [ x] Belgeleri açık (IFRA, MSDS, COA, alerjen)
- [ x] [İade süresi] içinde iade (öneri · süre sana bağlı)
- [ x] [Tutar] üzeri ücretsiz kargo (öneri · varsa)

**Nerede görünür**
- [x ] Üst şerit (sen)
- [ x] Ürün detayında sepete ekle butonunun altında (sen)
- [ x] Ana sayfada güven bandı (önceki konuşma)
- [ x] Sepet ve ödemede (öneri)

**Diğer**
- [ x] Gerçek yorumlar, "Doğrulanmış alıcı" etiketi (önceki konuşma)
- [ x] Çalışılan esans firmalarının adları (önceki konuşma)
- [ x] Şirket bilgileri footer'da: ünvan, adres, MERSİS/vergi no (önceki konuşma)

---

## 13. Yorumlar

- [x ] Ürün detayında yorumlar ve puan özeti (sen)
- [x ] Tüm yorumların toplandığı sayfa (sen)
- [x ] Yalnızca satın alanlar yorum yazabilir (öneri · "Doğrulanmış alıcı")
- [x ] Yorumda puan, metin, satın alınan gramaj (öneri)
- [x ] Ek puanlar: kalıcılık, yayılım, benzerlik — 5 üzerinden (öneri · muadil alıcısı için en önemli bilgi "ne kadar benziyor")
- [ x] Firmanın yoruma cevabı (öneri · müşteri iletişimi)

---


## 15. Bileşen listesi

Yukarıdaki maddelerin gerektirdiği bileşenler. Görünüşleri `components.md` yazılırsa orada, yazılmazsa diğer rule dosyalarına göre yapılır.

**Genel**
- [ x] Duyuru barı · Üst şerit · Header (masaüstü, mobil) · Mobil menü çekmecesi · Footer
- [ x] Arama kutusu ve anlık öneri listesi
- [ x] Breadcrumb · Bölüm başlığı (üst etiket + başlık + link)
- [ x] Buton (ana, ikincil, metin) · Input · Select · Checkbox · Radio · Textarea · Form satırı
- [x ] Etiket (Yeni, İndirimde, Outlet, Stokta yok) · Çip (filtre)
- [ x] Bildirim (toast) · Modal · Çekmece · Akordeon · Sekmeler
- [ x] Boş durum · Yükleniyor blokları · Sayfalama
- [x ] Tema düğmesi · Çerez bildirimi

**Ürün**
- [ x] Ürün kartı (katalog) · Ürün kartı (galeri) · Ürün satırı (liste, makale içi, sepet)
- [ x] Gramaj seçici · Fiyat (normal, indirimli) · Gram başı fiyat
- [ x] Nota listesi (görselli) · Teknik bilgiler tablosu · Mevsim göstergesi
- [ x] Belge satırı · Güven cümleleri listesi
- [ x] Favori düğmesi · "Gelince haber ver" formu
- [ x] Puan özeti · Yorum kartı · Yorum formu
- [ x] Filtre paneli · Araç satırı (sonuç sayısı, çipler, sıralama, görünüm)
- [ x] Mobil fiyat şeridi

**Alışveriş ve hesap**
- [ x] Mini sepet · Sepet satırı · Sipariş özeti · Ücretsiz kargo satırı · Kupon alanı
- [x ] Adres formu · Ödeme adımları · Sipariş durumu
- [x ] SMS kod girişi

**İçerik**
- [ x] Yazı kartı · Yazı başlık bloğu · Bilgi kutusu · Karışım oranı tablosu · Karışım hesaplayıcı

---