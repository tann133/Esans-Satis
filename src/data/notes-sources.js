// "Akor" yazan notaların kaynak, menşei ve elde ediliş bilgileri.
// Doğal hammaddesi olanlar için gerçek kaynak; doğada karşılığı olmayan kokular için hangi
// malzemelerle oluşturulduğu yazılır. Biçim: slug: [kaynak, menşei, elde ediliş]

const LAB = "Laboratuvarda oluşturulur";
const MIX = "Moleküllerin harmanlanması (akor)";

export const noteSources = {
  // --- İlk 22 nota ---
  amber: ["Labdanum, benzoin ve vanilyadan oluşan akor", "Labdanum: İspanya · Benzoin: Laos · Vanilya: Madagaskar", "Doğal reçinelerin harmanlanması"],
  deri: ["Huş katranı, safranal ve isobutil kinolin gibi malzemelerden akor", "Huş katranı: Rusya ve Kuzey Avrupa", "Doğal ve sentetik malzemelerin harmanlanması"],
  seftali: ["Gama-undekalakton gibi laktonlar", LAB, MIX],

  // --- Narenciye ve aromatik ---
  "kan-mandalinasi": ["Kan mandalinası kabuğu", "İtalya, Sicilya", "Soğuk sıkım"],
  "sekerlenmis-limon": ["Limon yağı, vanilin ve şekerli tatlandırıcı moleküller", LAB, MIX],
  kenevir: ["Kenevir (Cannabis sativa) yaprak ve çiçekleri", "Avrupa, Kanada", "Buhar distilasyonu"],

  // --- Yeşil ---
  "yesil-notalar": ["Cis-3-hekzenol gibi kesilmiş çimen kokulu moleküller", LAB, MIX],
  "yesil-yapraklar": ["Yaprak alkolü (cis-3-hekzenol) ve yeşil aldehitler", LAB, MIX],
  salatalik: ["Salatalık aldehiti gibi sulu ve yeşil moleküller", LAB, MIX],
  "bitkisel-notalar": ["Adaçayı, kekik ve çimen gibi otların harmanı", "Akdeniz", "Doğal yağların harmanlanması"],
  cay: ["Çay yaprağı absolüsü ve çay kokulu moleküller", "Çin, Hindistan", "Ekstraksiyon ve harmanlama"],
  "cin-cayi": ["Yeşil ve oolong çay yaprakları", "Çin", "Ekstraksiyon"],
  "siyah-cay": ["Siyah çay yaprağı absolüsü", "Hindistan, Sri Lanka", "Ekstraksiyon"],

  // --- Deniz ve su ---
  "deniz-notalari": ["Calone gibi deniz esintili moleküller", LAB, MIX],
  "sucul-notalar": ["Su ve nem hissi veren aldehit ve moleküller", LAB, MIX],
  "ozonik-notalar": ["Calone ve havadar aldehitler", LAB, MIX],
  "deniz-tuzu": ["Tuzlu ve mineralik moleküller, deniz yosunu ekstraktı", LAB, MIX],
  tuz: ["Tuzlu ve mineralik his veren moleküller", LAB, MIX],
  "deniz-yosunu": ["Deniz yosunu (alg) ekstraktı", "Fransa, Bretanya kıyıları", "Ekstraksiyon"],
  buz: ["Serinletici moleküller ve nane türevleri", LAB, MIX],

  // --- Baharatlı ---
  "kirmizi-biber": ["Kırmızı biber (Capsicum) oleoresini", "Hindistan, Meksika", "Ekstraksiyon"],
  paprika: ["Paprika (Capsicum annuum) oleoresini", "Macaristan, İspanya", "Ekstraksiyon"],
  baharatlar: ["Tarçın, karanfil, muskat ve biber yağlarının harmanı", "Sri Lanka, Endonezya, Hindistan", "Doğal yağların harmanlanması"],

  // --- Çiçeksi ---
  sakayik: ["Doğal yağı alınamaz; gülümsü ve meyvemsi moleküllerle yeniden oluşturulur", LAB, MIX],
  menekse: ["İyononlar ve menekşe yaprağı absolüsü", "Menekşe yaprağı: Fransa, Mısır", "Ekstraksiyon ve harmanlama"],
  muge: ["Doğal yağı alınamaz; hidroksisitronellal gibi moleküllerle oluşturulur", LAB, MIX],
  rezeda: ["Rezeda (Reseda odorata) çiçekleri; günümüzde çoğunlukla akor", "Fransa", "Ekstraksiyon ve harmanlama"],
  frezya: ["Doğal yağı alınamaz; linalool ve meyvemsi moleküllerle oluşturulur", LAB, MIX],
  siklamen: ["Doğal yağı alınamaz; siklamen aldehitiyle oluşturulur", LAB, MIX],
  manolya: ["Manolya (Michelia alba) çiçekleri", "Çin, Hindistan", "Buhar distilasyonu"],
  gardenya: ["Doğal yağı çok nadirdir; beyaz çiçek ve lakton molekülleriyle oluşturulur", LAB, MIX],
  sumbul: ["Sümbül (Hyacinthus) çiçekleri; günümüzde çoğunlukla akor", "Hollanda", "Ekstraksiyon ve harmanlama"],
  zambak: ["Doğal yağı alınamaz; beyaz çiçek ve baharatlı moleküllerle oluşturulur", LAB, MIX],
  leylak: ["Doğal yağı alınamaz; terpineol ve heliotropin gibi moleküllerle oluşturulur", LAB, MIX],
  "mor-salkim": ["Doğal yağı alınamaz; tatlı çiçeksi moleküllerle oluşturulur", LAB, MIX],
  "ipek-agaci-cicegi": ["İpek ağacı (Albizia julibrissin) çiçeklerini anlatan pudralı akor", LAB, MIX],
  lotus: ["Lotus (Nelumbo nucifera) çiçekleri; çoğunlukla sucul moleküllerle akor", "Hindistan, Mısır", "Ekstraksiyon ve harmanlama"],
  orkide: ["Kremsi, vanilyamsı ve baharatlı moleküllerle oluşturulan orkide yorumu", LAB, MIX],
  "siyah-orkide": ["Siyah frenk üzümü, vanilya ve paçuliyle oluşturulan koyu orkide yorumu", LAB, MIX],
  hibiskus: ["Hibiskus çiçeğini anlatan meyvemsi ve çiçeksi moleküller", LAB, MIX],
  "zeytin-cicegi": ["Zeytin ağacı çiçeğini anlatan yeşil ve ballı moleküller", LAB, MIX],
  "karanfil-cicegi": ["Öjenol ve çiçeksi moleküller; karanfil çiçeği absolüsü nadirdir", "Absolü: Mısır", "Ekstraksiyon ve harmanlama"],
  "tutun-cicegi": ["Tütün çiçeğini anlatan ballı ve beyaz çiçeksi moleküller", LAB, MIX],
  "beyaz-cicekler": ["Yasemin, portakal çiçeği ve sümbülteberin harmanı", "Hindistan, Tunus, Mısır", "Doğal ve sentetik malzemelerin harmanlanması"],
  cicekler: ["Gül, yasemin ve diğer çiçeklerin harmanı", "Türkiye, Hindistan, Fransa", "Doğal ve sentetik malzemelerin harmanlanması"],

  // --- Meyvemsi ---
  elma: ["Meyvemsi esterler (ör. etil 2-metilbutirat) ve yeşil moleküller", LAB, MIX],
  "kirmizi-elma": ["Tatlı meyvemsi esterler ve damaskonlar", LAB, MIX],
  armut: ["Hekzil asetat gibi armut kokulu esterler", LAB, MIX],
  "armut-cicegi": ["Armut çiçeğini anlatan hafif meyvemsi ve çiçeksi moleküller", LAB, MIX],
  ahududu: ["Ahududu ketonu ve meyvemsi esterler", LAB, MIX],
  cilek: ["Furaneol ve meyvemsi esterler", LAB, MIX],
  kiraz: ["Benzaldehit ve meyvemsi esterler", LAB, MIX],
  erik: ["Laktonlar ve koyu meyvemsi moleküller", LAB, MIX],
  kayisi: ["Laktonlar ve meyvemsi esterler", LAB, MIX],
  ananas: ["Allil kaproat gibi ananas kokulu esterler", LAB, MIX],
  mango: ["Tropikal meyvemsi moleküller ve laktonlar", LAB, MIX],
  lici: ["Gülümsü ve meyvemsi moleküller (ör. rose oksit)", LAB, MIX],
  carkifelek: ["Tropikal ve kükürtlü meyvemsi moleküller", LAB, MIX],
  "hindistan-cevizi": ["Gama-nonalakton gibi kremsi laktonlar", LAB, MIX],
  hurma: ["Karamelimsi ve kuru meyvemsi moleküller", LAB, MIX],
  incir: ["İncir yaprağı absolüsü ve sütlü laktonlar", "İncir yaprağı: Fransa, Fas", "Ekstraksiyon ve harmanlama"],
  "kirmizi-meyveler": ["Çilek, ahududu ve frenk üzümü kokulu moleküllerin harmanı", LAB, MIX],
  "meyveli-notalar": ["Farklı meyve kokulu esterlerin harmanı", LAB, MIX],
  "kuru-meyveler": ["Kuru üzüm, erik ve incir kokulu moleküller", LAB, MIX],
  "sekerlenmis-meyveler": ["Meyvemsi esterler ve şekerli moleküller", LAB, MIX],
  ravent: ["Ravent kokulu ekşimsi ve yeşil moleküller", LAB, MIX],

  // --- Odunsu ---
  "odunsu-notalar": ["Sedir, vetiver ve sentetik odunsu moleküllerin harmanı", "ABD, Haiti", "Doğal ve sentetik malzemelerin harmanlanması"],
  "maun-agaci": ["Maun ağacını anlatan kuru ve koyu odunsu moleküller", LAB, MIX],
  mese: ["Meşe odunu ve fıçı kokusunu anlatan moleküller (ör. viski laktonu)", LAB, MIX],
  "brezilya-gul-agaci": ["Gül ağacı (Aniba rosaeodora); koruma altında olduğu için çoğunlukla linalool ile akor", "Brezilya", "Buhar distilasyonu veya harmanlama"],
  "kasmir-agaci": ["Kaşmeran ve yumuşak odunsu misklerle oluşturulan akor", LAB, MIX],
  "amber-agaci": ["Ambroxan ve kuru odunsu amber molekülleri", LAB, MIX],
  "beyaz-odunlar": ["Temiz ve hafif odunsu moleküller", LAB, MIX],
  truf: ["Trüf mantarını anlatan topraksı ve kükürtlü moleküller", LAB, MIX],
  yosun: ["Ağaç ve meşe yosunu ekstraktları", "Balkanlar, Fas", "Ekstraksiyon"],

  // --- Reçine ve amber ---
  tutsu: ["Olibanum, mür ve diğer reçinelerin harmanı", "Umman, Somali", "Doğal reçinelerin harmanlanması"],
  recineler: ["Olibanum, benzoin, labdanum ve mür gibi reçinelerin harmanı", "Umman, Laos, İspanya, Somali", "Doğal reçinelerin harmanlanması"],
  ambergris: ["Doğal ambergris çok nadirdir; ambroxan gibi moleküllerle oluşturulur", "Doğal hali: okyanus kıyıları", "Harmanlama (doğal hali tentür)"],

  // --- Misk ---
  "beyaz-misk": ["Galaksolid ve habanolid gibi temiz sentetik miskler", LAB, MIX],
  sabun: ["Aldehitler ve temiz miskler", LAB, MIX],

  // --- Gurme ---
  "vanilya-cubugu": ["Vanilya orkidesinin (Vanilla planifolia) kapsülleri", "Madagaskar", "Ekstraksiyon (tentür)"],
  "vanilya-havyari": ["Vanilya çubuğunun içindeki tohumlar", "Madagaskar", "Ekstraksiyon"],
  "vanilya-orkidesi": ["Vanilya ve kremsi çiçeksi moleküllerle oluşturulan akor", LAB, MIX],
  "siyah-vanilya-kabugu": ["Kurutulmuş vanilya kapsülleri", "Madagaskar", "Ekstraksiyon"],
  bal: ["Balmumu absolüsü ve ballı moleküller (ör. fenilasetik asit)", "Balmumu: Fransa, Fas", "Ekstraksiyon ve harmanlama"],
  "beyaz-bal": ["Hafif ballı ve çiçeksi moleküller", LAB, MIX],
  pralin: ["Etil maltol, vanilin ve kavrulmuş fındık kokulu moleküller", LAB, MIX],
  "sekerli-badem": ["Benzaldehit, vanilin ve şekerli moleküller", LAB, MIX],
  badem: ["Benzaldehit ve kremsi moleküller", LAB, MIX],
  "aci-badem": ["Acı badem yağı (benzaldehit)", "İspanya, Kaliforniya", "Distilasyon veya sentez"],
  konyak: ["Konyak yağı (şarap mayası yağı) ve meyvemsi esterler", "Fransa", "Distilasyon ve harmanlama"],
  rom: ["Rom ekstraktı ve şekerli, likörümsü esterler", "Karayipler", "Ekstraksiyon ve harmanlama"],
  "beyaz-rom": ["Hafif likörümsü esterler", LAB, MIX],
  likor: ["Likörümsü esterler ve şekerli moleküller", LAB, MIX],
  "amaretto-likor": ["Benzaldehit, vanilin ve likörümsü esterler", LAB, MIX],
  kestane: ["Kavrulmuş kestaneyi anlatan tatlı ve nişastalı moleküller", LAB, MIX],
  sut: ["Sütlü laktonlar (ör. delta-dekalakton)", LAB, MIX],
  kremsanti: ["Kremsi laktonlar, vanilin ve şekerli moleküller", LAB, MIX],
  "panna-cotta": ["Sütlü laktonlar ve vanilin", LAB, MIX],
  karamel: ["Etil maltol, furaneol ve yanık şeker kokulu moleküller", LAB, MIX],
  tofi: ["Tereyağlı (diasetil) ve karamel kokulu moleküller", LAB, MIX],
  kakao: ["Kakao çekirdeği absolüsü", "Gana, Fildişi Sahili", "Ekstraksiyon"],
  cikolata: ["Kakao absolüsü, vanilin ve sütlü laktonlar", "Kakao: Gana", "Ekstraksiyon ve harmanlama"],
  "meksika-cikolatasi": ["Kakao absolüsü, tarçın ve biber", "Kakao: Meksika", "Ekstraksiyon ve harmanlama"],
  seker: ["Etil maltol gibi şekerli moleküller", LAB, MIX],
  "esmer-seker": ["Melas ve karamel kokulu moleküller", LAB, MIX],
  "pamuk-seker": ["Etil maltol ve vanilin", LAB, MIX],
  laktonlar: ["Gama ve delta laktonlar (kremsi, sütlü moleküller)", LAB, "Sentez"],
  susam: ["Kavrulmuş susamı anlatan pirazinler ve yağlı moleküller", LAB, MIX],
  pirinc: ["Pirinç ve sütü anlatan kremsi ve nişastalı moleküller", LAB, MIX],
  "meyan-koku": ["Meyan kökü (Glycyrrhiza glabra) ekstraktı", "Türkiye, İran", "Ekstraksiyon"],

  // --- Deri ve hayvansı ---
  suet: ["Süet deriyi anlatan pudralı ve derimsi moleküller (ör. suederal)", LAB, MIX],
  "tutun-yapragi": ["Tütün yaprağı absolüsü", "Balkanlar, ABD", "Ekstraksiyon"],
  "hayvansi-notalar": ["Misk, kastoreum ve sivet kokusunu veren sentetik moleküller", LAB, MIX],
  "kunduz-yagi": ["Kastoreumu yeniden oluşturan derimsi ve dumanlı moleküller", LAB, MIX],

  // --- Mineral ve pudralı ---
  "mineralik-notalar": ["Islak taş hissi veren mineralik moleküller", LAB, MIX],
  "cakmak-tasi": ["Kıvılcım ve duman hissi veren mineralik moleküller", LAB, MIX],
  kum: ["Güneşte ısınmış kumu anlatan sıcak ve mineralik moleküller", LAB, MIX],
  "pudrali-notalar": ["İris, menekşe (iyononlar) ve pudralı misklerin harmanı", LAB, MIX],
};
