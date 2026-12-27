// Rehber ve yazılar. Her yazı bloklardan oluşur; blok türleri ArticleBody bileşeninde çizilir:
// p (paragraf), h2 (ara başlık, içindekilere girer), quote (alıntı), callout (bilgi kutusu),
// timeline (zaman çizelgesi), facts (numaralı bilgi kartları), list (madde listesi), table (tablo).
// Yasal not: yazılarda belirli marka veya ürün adı geçmez; yalnızca genel ve tarihî bilgi verilir.

export const articleTypes = {
  dunya: "Parfüm dünyası",
  bilgi: "Bunları biliyor muydunuz?",
  kimya: "Kokunun bilimi",
  rehber: "Esans rehberi",
};

export const articles = [
  {
    "slug": "esans-belgeleri-rehberi-ifra-msds-coa-alerjen",
    "type": "rehber",
    "title": "IFRA, MSDS, COA ve alerjen belgesi: Esans alırken bilmeniz gerekenler",
    "excerpt": "Her esansın ürün sayfasında indirebileceğiniz dört belge var. Her birinin ne olduğunu, içinde neler yazdığını ve neden önemli olduğunu sade bir dille anlattık.",
    "date": {
      "iso": "2026-12-27",
      "label": "27 Aralık 2026"
    },
    "cover": "Bir esansın kimlik kartı",
    "keywords": [
      "IFRA sertifikası nedir",
      "MSDS nedir",
      "güvenlik bilgi formu",
      "COA belgesi",
      "parfüm alerjenleri",
      "esans belgeleri"
    ],
    "notes": [],
    "blocks": [
      {
        "t": "p",
        "text": "Bir esans aldığınızda elinize yalnızca kokulu bir sıvı geçmez; onunla birlikte bir de belge dosyası gelir. IFRA, MSDS, COA ve alerjen beyanı gibi kısaltmalar ilk bakışta karmaşık görünebilir ama aslında hepsi aynı amaca hizmet eder: bir esansın kimlik kartını oluşturmak."
      },
      {
        "t": "p",
        "text": "Bu belgeler, esansı hazırlayan tedarikçinin üç temel soruya verdiği cevaplardır: Bu ürün ne? Güvenli mi, nasıl kullanılmalı? Elimdeki parti gerçekten olması gerektiği gibi mi? Bu yazıda her belgeyi sırayla, kendi parfümünü yapan biri için ne işe yaradığıyla birlikte anlatıyoruz."
      },
      {
        "t": "callout",
        "title": "Kısaca",
        "text": "IFRA ne kadar kullanabileceğinizi, MSDS nasıl güvenle saklayıp kullanacağınızı, COA elinizdeki partinin doğru olup olmadığını, alerjen beyanı ise etikette nelerin yazılması gerektiğini söyler."
      },
      {
        "t": "h2",
        "id": "ifra",
        "text": "IFRA uygunluk belgesi"
      },
      {
        "t": "p",
        "text": "IFRA, Uluslararası Koku Derneği'nin (International Fragrance Association) kısaltmasıdır. Dernek, koku hammaddelerinin güvenli kullanımı için bilimsel değerlendirmelere dayanan standartlar yayımlar. IFRA uygunluk belgesi, bir esansın bu standartlara göre hangi ürün türünde en fazla yüzde kaç oranında kullanılabileceğini gösterir."
      },
      {
        "t": "p",
        "text": "Belgede, ürün kategorilerine göre izin verilen en yüksek kullanım oranları yer alır. Örneğin aynı esans için parfümlerin yer aldığı Kategori 4'te bir oran, vücut kremleri için başka bir oran, cilde temas etmeyen mum ve oda kokusu gibi ürünler için ise çok daha yüksek bir oran yazabilir. Belgede ayrıca hangi IFRA değişikliğine (amendment) göre hazırlandığı belirtilir."
      },
      {
        "t": "list",
        "items": [
          "Belgeyi IFRA'nın kendisi vermez. Esansın üreticisi ya da onun adına değerlendirme yapan şirketler, belgeyi IFRA standartlarına göre hazırlar.",
          "Standartlar bilimsel verilere göre düzenli olarak güncellenir; her güncellemeye bir değişiklik numarası verilir. 52. değişikliğin resmi bildiriminin Ocak 2027'de yayımlanması bekleniyor.",
          "Bu yüzden belgenin hangi değişikliğe göre hazırlandığına bakmak önemlidir. Güncel olmayan bir belgedeki oran, yeni standartlarda değişmiş olabilir."
        ]
      },
      {
        "t": "callout",
        "title": "Kendi parfümünüzü yaparken",
        "text": "Parfüm için Kategori 4'teki oranı esas alın. Karışım hesaplayıcımız, esansın IFRA sınırını aştığınızda sizi uyarır."
      },
      {
        "t": "h2",
        "id": "msds",
        "text": "MSDS (Güvenlik Bilgi Formu)"
      },
      {
        "t": "p",
        "text": "MSDS ya da günümüzdeki adıyla SDS, Güvenlik Bilgi Formu'dur. Bir ürünün olası zararlarını ve güvenli kullanımını anlatan standart bir belgedir. Türkiye'de bu formların hazırlanması Güvenlik Bilgi Formları Hakkında Yönetmelik ile düzenlenir. Yönetmelik; formların nasıl hazırlanacağını ve dağıtılacağını, hangi bilgileri içermesi gerektiğini ve formu hazırlayan kişinin belgelendirilmesini kapsar."
      },
      {
        "t": "p",
        "text": "Bir güvenlik bilgi formu her zaman aynı düzende, 16 bölümden oluşur. Kendi parfümünü yapan biri için en önemli bölümler şunlardır:"
      },
      {
        "t": "list",
        "items": [
          "Zararlılık tanımlaması: ürünün etiketinde hangi uyarı işaretlerinin ve ifadelerinin bulunması gerektiği.",
          "İlk yardım önlemleri: esans göze kaçarsa, cilde temas ederse ya da yutulursa ne yapılacağı.",
          "Elleçleme ve depolama: esansın hangi koşullarda, hangi sıcaklıkta ve nasıl bir kapta saklanacağı.",
          "Fiziksel ve kimyasal özellikler: özellikle parlama noktası, yani esansın alev alabilecek buhar oluşturduğu en düşük sıcaklık.",
          "Maruz kalma kontrolleri ve kişisel korunma: çalışırken eldiven, gözlük ya da havalandırma gerekip gerekmediği."
        ]
      },
      {
        "t": "p",
        "text": "Esansı evde ya da küçük bir atölyede güvenle saklamak ve kullanmak isteyen herkes için MSDS, ilk bakılması gereken belgedir."
      },
      {
        "t": "h2",
        "id": "coa",
        "text": "COA (Analiz sertifikası)"
      },
      {
        "t": "p",
        "text": "COA, İngilizce Certificate of Analysis ifadesinin kısaltmasıdır. Diğer belgelerden en önemli farkı şudur: IFRA ve MSDS ürüne aittir, COA ise elinizdeki o partiye (lot) aittir. Her üretim partisi için ayrı bir analiz yapılır ve sonuçları bu belgeye yazılır."
      },
      {
        "t": "p",
        "text": "Bir COA'da genellikle şu bilgiler bulunur: lot numarası, üretim ve son kullanma tarihi, yoğunluk, kırılma indisi, renk ve koku uygunluğu. Bu değerler, ürünün olması gereken değer aralıklarıyla yan yana yazılır; böylece o partinin standartlara uyup uymadığı tek bakışta görülür."
      },
      {
        "t": "callout",
        "title": "Lot numarasını saklayın",
        "text": "Şişenin üzerindeki lot numarası ile COA'daki numara aynı olmalıdır. Bir sorun yaşarsanız tedarikçiye bu numarayla başvurmak işinizi kolaylaştırır."
      },
      {
        "t": "h2",
        "id": "alerjen",
        "text": "Alerjen beyanı"
      },
      {
        "t": "p",
        "text": "Alerjen beyanı, esansın içinde bulunan ve bazı kişilerde alerjik tepkiye yol açabilen koku maddelerini ve bunların oranlarını listeleyen belgedir. Linalool, limonen ve kumarin bu maddelere örnektir; birçok doğal yağda da bulunurlar."
      },
      {
        "t": "p",
        "text": "Bu belge önemlidir, çünkü son ürünün etiketinde hangi maddelerin ayrıca yazılması gerektiğini belirler. Avrupa Birliği'nde bu kurallar yakın zamanda önemli ölçüde sıkılaştı:"
      },
      {
        "t": "list",
        "items": [
          "Etikette ayrı ayrı yazılması gereken alerjen listesi eski 24 maddeden 80'in üzerine çıktı.",
          "Bir alerjen, ciltte kalan üründe (parfüm, krem) %0,001'in, durulanan üründe (sabun, şampuan) %0,01'in üzerindeyse etikette yazılmak zorundadır.",
          "31 Temmuz 2026'dan bu yana yeni kurallara uymayan kozmetik ürünler AB pazarına yeni olarak sunulamıyor. Zaten piyasada olan ürünler için geçiş süresi 31 Temmuz 2028'de sona eriyor."
        ]
      },
      {
        "t": "p",
        "text": "Alerjen beyanındaki oranlar esansın kendisine aittir. Son üründeki oranı bulmak için bu değeri, parfümünüzdeki esans oranıyla çarpmanız gerekir. Örneğin esansta %2 linalool varsa ve parfümünüzde %20 esans kullandıysanız, parfümdeki linalool oranı %0,4 olur."
      },
      {
        "t": "h2",
        "id": "bir-bakista",
        "text": "Dört belge bir bakışta"
      },
      {
        "t": "table",
        "head": ["Belge", "Neye aittir?", "Temel bilgisi", "Size ne söyler?"],
        "rows": [
          ["IFRA", "Esansın formülüne", "Kategoriye göre en yüksek kullanım oranı", "Esansı en fazla ne oranda kullanabileceğinizi"],
          ["MSDS", "Esansın formülüne", "16 bölümlük güvenlik bilgisi", "Nasıl saklayıp güvenle kullanacağınızı"],
          ["COA", "O üretim partisine (lot)", "Lot numarası, tarihler, yoğunluk, kırılma indisi", "Elinizdeki partinin standartlara uyup uymadığını"],
          ["Alerjen beyanı", "Esansın formülüne", "Alerjen maddeler ve oranları", "Hangi maddelerin etikette yazılması gerektiğini"]
        ],
        "caption": "Belgelerin tamamı ürün sayfasındaki Belgeler bölümünden indirilebilir."
      },
      {
        "t": "h2",
        "id": "kapanis",
        "text": "Belgelerini paylaşan tedarikçi güvenilir tedarikçidir"
      },
      {
        "t": "p",
        "text": "Bir esansın belgelerini açıkça paylaşan tedarikçi, ürününün arkasında durduğunu gösterir. Belgeler size yalnızca güvenlik bilgisi vermez; neyi, ne kadar ve nasıl kullanacağınızı da söyler."
      },
      {
        "t": "p",
        "text": "Sitemizdeki her esansın IFRA, MSDS, COA ve alerjen belgelerini, ürün sayfasındaki Belgeler bölümünden indirebilirsiniz. Aklınıza takılan bir şey olursa bize her zaman ulaşabilirsiniz."
      }
    ]
  },
  {
    "slug": "notalar-bir-dildir-parfumdeki-kokular-neyden-yapilir",
    "type": "kimya",
    "title": "Notalar bir dildir: Parfümdeki kokular gerçekte neyden yapılır?",
    "excerpt": "Parfümleri notalarla anlatırız ama şişedeki kokuların çoğu laboratuvarda doğar. Akorların nasıl kurulduğunu ve hangi molekülün hangi kokuyu taklit ettiğini anlattık.",
    "date": {
      "iso": "2026-12-27",
      "label": "27 Aralık 2026"
    },
    "cover": "Şişedeki deniz",
    "keywords": [
      "parfüm notaları nedir",
      "aroma kimyasalları",
      "parfüm akoru",
      "sentetik misk",
      "parfüm neyden yapılır"
    ],
    "notes": [
      "deniz-notalari",
      "muge",
      "vanilya",
      "hedion",
      "yasemin",
      "ambroxan",
      "ambergris",
      "misk",
      "beyaz-misk",
      "deri",
      "tutun",
      "seftali",
      "laktonlar",
      "aldehitler"
    ],
    "blocks": [
      {
        "t": "p",
        "text": "Bir parfümün tanıtımında \"deniz notaları\" yazdığını gördüğünüzde, şişenin içinde gerçekten deniz suyu olduğunu düşünmezsiniz. Peki o zaman o tuzlu, havadar esinti nereden geliyor? Yağmur sonrası toprağın kokusu, yeni bir deri ceketin kokusu ya da olgun bir şeftalinin kadifemsi tatlılığı şişeye nasıl giriyor?"
      },
      {
        "t": "p",
        "text": "Cevap, parfümeriyi çoğumuzun düşündüğünden çok daha ilginç bir yere götürüyor: kokuların büyük kısmı bir bahçeden değil, bir laboratuvardan geliyor."
      },
      {
        "t": "h2",
        "id": "nota-bir-tarif",
        "text": "Nota bir içerik değil, bir tarif"
      },
      {
        "t": "p",
        "text": "Parfümlerin üzerindeki nota listesi bir içindekiler listesi değildir. Notalar; parfümcülerin, markaların ve parfüm severlerin bir kokuyu anlatmak için kullandığı ortak bir dildir. \"Üst notada bergamot, kalpte yasemin, tabanda misk\" dediğimizde, kokunun nasıl bir izlenim bıraktığını tarif ederiz; şişede bu malzemelerin birebir bulunduğunu söylemeyiz."
      },
      {
        "t": "p",
        "text": "Bir nota bazen gerçekten o bitkiden elde edilen bir yağdır, bazen o kokuyu taklit eden tek bir moleküldür, bazen de birkaç molekülün birlikte oluşturduğu bir izlenimdir. Listedeki her notanın şişede birebir karşılığı yoktur; olması da gerekmez."
      },
      {
        "t": "quote",
        "text": "Nota listesi bir içindekiler listesi değil, bir kokunun tarifidir."
      },
      {
        "t": "h2",
        "id": "dogadan-alinamayan",
        "text": "Doğadan alınamayan kokular"
      },
      {
        "t": "p",
        "text": "Doğadaki her kokulu şeyden parfüm yağı elde edilemez. Bazı çiçekler kokularını damıtma ya da ekstraksiyon sırasında kaybeder. Müge bunun en bilinen örneğidir: o temiz ve yeşil bahar kokusunu çiçeğin kendisinden almak pratikte mümkün değildir; parfümlerdeki müge notası tamamen moleküllerle oluşturulur. Şakayık, leylak ve frezya da aynı gruptadır."
      },
      {
        "t": "p",
        "text": "Bazı hammaddeler ise elde edilebilir ama çok pahalıdır. Bir kilogram gül yağı için tonlarca gül yaprağı gerekir; iris kökleri yıllarca kurutulur. Deniz, yağmur, kar ya da temiz hava gibi kokuların ise elde edilebilecek fiziksel bir kaynağı hiç yoktur. Bu kokular ancak onları hatırlatan moleküllerle şişeye girebilir."
      },
      {
        "t": "h2",
        "id": "molekulle-yakalamak",
        "text": "Kokuyu molekülle yakalamak"
      },
      {
        "t": "p",
        "text": "Kimyacılar on dokuzuncu yüzyıldan bu yana doğadaki kokuların sorumlusu olan molekülleri tek tek tanımlıyor ve laboratuvarda üretiyor. Bazıları doğadaki kokunun birebir aynısıdır, bazıları ise doğada hiç bulunmayan ama bir kokuyu çok iyi hatırlatan yeni moleküllerdir. İşte parfümeriyi değiştiren birkaç tanınmış örnek:"
      },
      {
        "t": "facts",
        "items": [
          {
            "figure": "Vanilin",
            "title": "Vanilyanın yerini alan molekül",
            "text": "Vanilya kapsüllerinin kokusunu veren ana molekül olan vanilin, on dokuzuncu yüzyılın sonunda laboratuvarda üretilmeye başlandı. Bugün dünyada kullanılan vanilya kokusunun çok büyük kısmı doğal kapsüllerden değil, vanilinden gelir."
          },
          {
            "figure": "Kalon",
            "title": "Deniz ve karpuz hissi",
            "text": "Kalon (Calone), doğada bulunmayan bir moleküldür. Tuzlu bir deniz esintisi ile karpuz kabuğu arasında bir koku verir. Doksanlı yılların ferah ve deniz esintili parfümlerinin imzası olmuştur."
          },
          {
            "figure": "Hedion",
            "title": "Yasemine ferahlık",
            "text": "Hedion, yasemin kokusunun havadar ve ferah yüzünü taşır. Tek başına çok hafif kokar ama bir parfüme eklendiğinde ona ışıltı ve hacim kazandırır. Bugün parfümlerin büyük çoğunluğunda bulunur."
          },
          {
            "figure": "Ambroksan",
            "title": "Ambergrisin yerini alan molekül",
            "text": "Ambergris, balinalardan gelen çok nadir ve pahalı bir maddedir. Ambroksan, misk adaçayından elde edilen bir başlangıç maddesinden üretilir ve ambergrisin sıcak, tenimsi, hafif tuzlu kokusunu verir. Modern parfümlerin en sevilen tabanlarındandır."
          },
          {
            "figure": "Sentetik misk",
            "title": "Hayvansal miskin yerini alan moleküller",
            "text": "Misk bir zamanlar misk geyiğinden elde edilirdi. Bugün parfümlerde kullanılan misklerin tamamı laboratuvarda üretilir. Temiz çamaşırdan sıcak tene kadar farklı tonlarda yüzlerce misk molekülü vardır."
          }
        ]
      },
      {
        "t": "h2",
        "id": "akor",
        "text": "Akor nedir, nasıl taklit edilir?"
      },
      {
        "t": "p",
        "text": "Bazı kokular tek bir molekülle değil, birkaç molekülün bir araya gelmesiyle oluşur. Parfümeride buna akor denir. Müzikteki gibi; tek tek notalar birleştiğinde kulağa tek bir ses gibi gelen bir uyum ortaya çıkar. Burnumuz da birkaç molekülü birlikte algıladığında onları tek bir koku olarak yorumlar."
      },
      {
        "t": "list",
        "items": [
          "Deri akoru: huş katranının dumanlı kokusu, derimsi ve hafif hayvansı moleküllerle birleşerek yeni bir deri ceketin kokusunu oluşturur.",
          "Tütün akoru: tütün yaprağı absolüsü; bal, kuru meyve tonları ve tonka çekirdeğindeki kumarinle zenginleştirilir.",
          "Temiz çamaşır akoru: köpüklü aldehitler ve beyaz misklerin buluşmasıyla yeni yıkanmış çamaşır hissi doğar.",
          "Şeftali akoru: şeftaliden yağ elde edilemez; laktonlar adı verilen kremsi moleküller olgun şeftalinin kadifemsi tatlılığını taklit eder."
        ]
      },
      {
        "t": "callout",
        "title": "Bir akoru tanımanın yolu",
        "text": "Bir parfümde \"deri\" ya da \"temiz çamaşır\" gibi doğrudan bir malzemeye karşılık gelmeyen bir nota görüyorsanız, büyük ihtimalle bu bir akordur."
      },
      {
        "t": "h2",
        "id": "sentetik-kotu-degil",
        "text": "Sentetik \"kötü\" demek değil"
      },
      {
        "t": "p",
        "text": "\"Sentetik\" kelimesi çoğu zaman olumsuz bir anlamla kullanılır. Oysa parfümeride laboratuvarda üretilen moleküllerin önemli avantajları vardır:"
      },
      {
        "t": "list",
        "items": [
          "Her partide aynı koku: doğal hammaddeler iklime, hasada ve yıla göre değişir; bir molekül her üretimde aynı kokar.",
          "Daha iyi kontrol edilen güvenlik: saf bir molekülün içeriği ve alerjen durumu kesin olarak bilinir, kullanım sınırları buna göre belirlenir.",
          "Hayvansal hammaddeye gerek yok: misk ve ambergris gibi kokular artık hiçbir hayvana zarar vermeden elde edilir.",
          "Nadir bitkilerin korunması: aşırı toplanma tehdidi altındaki ağaç ve bitkilerin yerine onların kokusunu veren moleküller kullanılabilir."
        ]
      },
      {
        "t": "p",
        "text": "İyi bir parfüm genellikle doğal yağlar ile moleküllerin dengeli bir buluşmasıdır: doğal hammaddeler derinlik ve canlılık verir, moleküller ise tutarlılık, kalıcılık ve doğada olmayan yeni tonlar kazandırır."
      },
      {
        "t": "h2",
        "id": "muadil",
        "text": "Muadil esanslar bu yüzden mümkün"
      },
      {
        "t": "p",
        "text": "Bir parfüm, aslında moleküllerden ve hammaddelerden oluşan bir formüldür. Bir kokunun hangi notalardan ve akorlardan oluştuğu anlaşılabildiği için, benzer bir koku izlenimi farklı bir formülle yeniden kurulabilir."
      },
      {
        "t": "p",
        "text": "Muadil esanslar tam olarak budur: bilinen bir parfümün kopyası değil, ona benzer bir koku profili sunan ve kendi formülüyle hazırlanan esanslardır. Esans firmaları bunu, tanınmış bir kokunun karakterini oluşturan notaları ve akorları yeniden yorumlayarak yapar."
      },
      {
        "t": "callout",
        "title": "Esans seçerken",
        "text": "Esans sayfalarındaki notalar, kokunun nasıl bir izlenim bıraktığını anlatır. Belgeler bölümündeki IFRA ve alerjen bilgileri ise esansın nasıl güvenle kullanılacağı hakkında size en doğru bilgiyi verir."
      },
      {
        "t": "h2",
        "id": "kapanis",
        "text": "Bir dahaki sefere nota listesine baktığınızda"
      },
      {
        "t": "p",
        "text": "Bir parfümün nota listesini okurken, onu bir malzeme listesi gibi değil, bir kokunun hikâyesi gibi okuyun. \"Deniz\" bir esintiyi, \"deri\" bir dokuyu, \"beyaz misk\" temiz bir teni anlatır. Bu kokuların arkasında bazen bir çiçek tarlası, bazen de bir kimyacının yıllarca süren çalışması vardır."
      },
      {
        "t": "p",
        "text": "Ve belki de parfümün en güzel yanı budur: doğada asla şişeye sığmayacak kokuları bile birkaç damlada yakalayabilmek."
      }
    ]
  },
  {
    slug: "parfumun-binlerce-yillik-yolculugu",
    type: "dunya",
    title: "Parfümün binlerce yıllık yolculuğu",
    excerpt: "Mezopotamya'nın tütsülerinden bugünün laboratuvarlarına: kokunun insanlıkla birlikte nasıl değiştiğinin hikâyesi.",
    date: { iso: "2026-12-15", label: "15 Aralık 2026" },
    cover: "Tütsüden şişeye",
    notes: ["olibanum", "mur", "gul", "neroli", "bergamot", "lavanta", "kumarin", "aldehitler", "ambroxan"],
    blocks: [
      { t: "p", text: "Parfüm sözcüğü Latince per fumum, yani dumanın içinden ifadesinden gelir. Bu küçük ayrıntı, kokunun insanlıkla olan ilk ilişkisini özetler: tanrılara sunulan tütsüler, tapınaklarda yükselen dumanlar ve sıcak taşlara serpilen reçineler. Bugün şık şişelerde taşıdığımız parfümler, binlerce yıl süren bu yolculuğun son durağı." },
      { t: "p", text: "Bu yazıda kokunun antik tapınaklardan modern laboratuvarlara uzanan hikâyesini, parfümeriyi değiştiren buluşlarla birlikte anlatıyoruz." },

      { t: "h2", id: "ilk-kokular", text: "İlk kokular: duman ve reçine" },
      { t: "p", text: "Bilinen en eski koku kullanımları Mezopotamya ve Mısır'a uzanır. Olibanum ve mür gibi reçineler yakılarak hem dini törenlerde hem de evlerde kullanılırdı. Mısırlılar kyphi adını verdikleri, bal, şarap, kuru meyve ve reçinelerden oluşan bir tütsü karışımı hazırlardı. Kokulu yağlar ise hem güzellik hem de mumyalama gibi törensel işler için kullanılırdı." },
      { t: "p", text: "Mezopotamya'da yaklaşık üç bin iki yüz yıl önce yaşamış Tapputi adlı bir kadın, kil tabletlerde adı geçen ilk koku ustası olarak kabul edilir. Tapputi'nin çiçekleri, yağları ve suyu damıtıp süzerek kokulu karışımlar hazırladığı anlatılır. Bu da onu kayıtlara geçmiş ilk kimyacılardan biri yapar." },
      { t: "callout", title: "Kokunun ilk adresi tapınaklardı", text: "Antik dünyada koku, tanrılarla iletişim kurmanın bir yolu sayılırdı. Yükselen dumanın duaları göğe taşıdığına inanılırdı. Bu yüzden ilk koku ustaları çoğunlukla rahipler ve tapınak görevlileriydi." },

      { t: "h2", id: "damitma", text: "Damıtmanın keşfi ve gül suyu" },
      { t: "p", text: "Parfümeride asıl kırılma, damıtma tekniğinin gelişmesiyle yaşandı. Orta Çağ İslam dünyasının hekimleri ve kimyacıları, buhar damıtmayı geliştirerek bitkilerin kokusunu yoğun biçimde yakalamayı başardı. Gül suyu ve gül yağı bu dönemde yaygınlaştı; Anadolu, İran ve Orta Doğu'dan çıkan gül ürünleri ticaret yollarıyla dünyaya yayıldı." },
      { t: "p", text: "Bu miras bugün de yaşıyor: Isparta ve Bulgaristan'daki gül vadileri, dünyada kullanılan gül yağının büyük kısmını karşılıyor. Tek bir kilogram gül yağı için tonlarca gül yaprağının elle toplanması gerekiyor." },
      { t: "quote", text: "Bir damla gül yağı, bir bahçenin sabahını içinde taşır." },

      { t: "h2", id: "avrupa", text: "Avrupa'da parfüm: Grasse ve kolonya" },
      { t: "p", text: "Ortaçağ Avrupa'sında kokular önce sağlıkla ilişkilendirildi. Alkolde çözülmüş bitki özleri hem ilaç hem de koku olarak kullanılırdı. Rönesans'la birlikte İtalya ve Fransa'da parfüm saray hayatının bir parçası oldu. Güney Fransa'daki Grasse kasabası, önce deri eldivenleri kokulandırmak için çiçek yetiştirmeye başladı; zamanla dünyanın parfüm başkenti oldu." },
      { t: "p", text: "On sekizinci yüzyılın başında Almanya'nın Köln şehrinde hazırlanan narenciye ve aromatik ot ağırlıklı hafif bir koku, şehrin adıyla anılmaya başladı: kolonya, yani Köln suyu. Bergamot, limon, neroli ve biberiyeden oluşan bu ferah kokular, bugün hâlâ kolonyaların temelini oluşturuyor. Türkiye'nin limon kolonyası geleneği de bu ailenin yerel ve sevilen bir yorumu." },

      { t: "h2", id: "modern", text: "Kimyanın parfümeriye girişi" },
      { t: "p", text: "On dokuzuncu yüzyılın ikinci yarısında kimyacılar, doğada bulunan koku moleküllerini laboratuvarda üretmeyi başardı. Tonka çekirdeğinin saman ve badem kokusunu veren kumarin bunların ilklerindendi. Kısa süre sonra kumarini lavantayla birleştiren parfümler, fougère adı verilen yeni bir koku ailesinin doğmasını sağladı." },
      { t: "p", text: "Yirminci yüzyılın başında aldehitler adı verilen moleküller, parfümlere daha önce görülmemiş bir ışıltı ve köpüklü bir parlaklık kazandırdı. Artık parfümcüler yalnızca doğanın verdikleriyle sınırlı değildi; doğada hiç var olmayan kokuları da tasarlayabiliyorlardı." },
      { t: "timeline", items: [
        { year: "MÖ 1200 civarı", title: "İlk koku ustası", text: "Mezopotamya'da Tapputi'nin kokulu karışımlar hazırladığı kil tabletlere kaydedilir." },
        { year: "MÖ 1000'ler", title: "Mısır'da kyphi", text: "Reçine, bal ve şaraptan yapılan kyphi tütsüsü tapınaklarda yakılır." },
        { year: "10.–11. yüzyıl", title: "Buhar damıtma", text: "İslam dünyasında gelişen damıtma teknikleriyle gül suyu ve gül yağı yaygınlaşır." },
        { year: "16. yüzyıl", title: "Grasse'ın yükselişi", text: "Güney Fransa'da çiçek tarımı gelişir; Grasse parfüm merkezi olur." },
        { year: "18. yüzyıl başı", title: "Kolonya doğuyor", text: "Köln'de hazırlanan narenciyeli hafif kokular kolonya adıyla yayılır." },
        { year: "1868", title: "Kumarin sentezlenir", text: "Tonka çekirdeğindeki koku molekülü laboratuvarda üretilir; sentetik parfümeri çağı başlar." },
        { year: "1920'ler", title: "Aldehitler", text: "Aldehitler parfümlere köpüklü bir ışıltı kazandırır ve modern parfümeriyi biçimlendirir." },
        { year: "Bugün", title: "Kurallar ve sürdürülebilirlik", text: "IFRA standartları güvenli kullanım sınırlarını belirler; hayvansal hammaddelerin yerini sentetik karşılıkları alır." },
      ] },

      { t: "h2", id: "bugun", text: "Bugünün parfümerisi" },
      { t: "p", text: "Bugün bir parfüm, doğal yağlar ile laboratuvarda tasarlanmış moleküllerin dengeli bir buluşmasıdır. Doğal hammaddeler kokuya derinlik ve canlılık verir; sentetik moleküller ise kalıcılık, tutarlılık ve doğada bulunmayan yeni tonlar kazandırır. Misk ve ambergris gibi bir zamanlar hayvanlardan elde edilen kokular artık tamamen sentetik ve hayvan dostudur." },
      { t: "p", text: "Uluslararası Parfüm Birliği IFRA, her hammadde için güvenli kullanım oranlarını belirler. Kaliteli bir esansın IFRA belgesinin açık olması, o kokunun cilt üzerinde güvenle kullanılabileceğinin göstergesidir." },
      { t: "callout", title: "Kendi parfümünüzü yaparken", text: "Esansınızın IFRA belgesindeki en yüksek kullanım oranına dikkat edin. Karışım hesaplayıcımız, seçtiğiniz esansın IFRA sınırını aştığınızda sizi uyarır." },
      { t: "p", text: "Binlerce yıl önce tapınaklarda yükselen duman ile bugün bileğimize sıktığımız parfüm aynı arzudan doğar: güzel bir kokunun bir anı, bir duyguyu ve bir kimliği taşıyabileceğine olan inanç." },
    ],
  },

  {
    slug: "kokular-hakkinda-sasirtici-bilgiler",
    type: "bilgi",
    title: "Kokular hakkında 12 şaşırtıcı bilgi",
    excerpt: "Bir kilo gül yağı için kaç ton gül gerekir? Neden kendi parfümümüzü bir süre sonra duymayız? Parfüm dünyasının az bilinen gerçekleri.",
    date: { iso: "2026-12-22", label: "22 Aralık 2026" },
    cover: "Burnun bilmedikleri",
    notes: ["gul", "iris", "yasemin", "vanilya", "oud", "ambergris", "misk", "iso-e-super", "kahve"],
    blocks: [
      { t: "p", text: "Her gün onlarca kokuyla karşılaşırız ama kokunun nasıl çalıştığını ya da sevdiğimiz parfümün arkasında neler olduğunu pek düşünmeyiz. Bu yazıda parfüm dünyasının en şaşırtıcı ve en az bilinen gerçeklerini bir araya getirdik." },
      { t: "facts", items: [
        { figure: "~4 ton", title: "Bir kilogram gül yağı için gereken gül yaprağı", text: "Gül yağı parfümerinin en pahalı hammaddelerindendir. Bir kilogram yağ için yaklaşık dört ton gül yaprağının, kokunun en yoğun olduğu sabah saatlerinde elle toplanması gerekir." },
        { figure: "3 yıl", title: "İris kökünün kurumak için beklediği süre", text: "İris yağı çiçekten değil, süsen bitkisinin kökünden elde edilir. Kökler kokularını geliştirmek için yaklaşık üç yıl kurutulur. Bu yüzden iris, altından değerli hammaddeler arasında sayılır." },
        { figure: "Gece", title: "Yaseminin kokusu en çok ne zaman yoğundur?", text: "Yasemin çiçekleri kokusunu en yoğun gece ve sabahın erken saatlerinde salar. Bu yüzden toplama işi güneş doğmadan önce başlar." },
        { figure: "El ile", title: "Vanilya nasıl tozlanır?", text: "Vanilya bir orkidedir ve anavatanı dışındaki ülkelerde doğal tozlayıcısı yoktur. Bu yüzden Madagaskar gibi üretim merkezlerinde her çiçek tek tek elle tozlanır. Vanilyanın pahalı olmasının en büyük nedeni budur." },
        { figure: "Mantar", title: "Oud bir savunma tepkisidir", text: "Oud, agar ağacının bir mantar enfeksiyonuna karşı ürettiği koyu reçineden elde edilir. Yani dünyanın en değerli kokularından biri, aslında ağacın kendini koruma çabasının sonucudur." },
        { figure: "Okyanus", title: "Ambergris denizden gelir", text: "Ambergris, ispermeçet balinalarının sindirim sisteminde oluşan ve yıllarca okyanusta yüzerek olgunlaşan bir maddedir. Doğal hali çok nadir olduğu için parfümlerde bugün ambroxan gibi sentetik moleküllerle yeniden oluşturulur." },
        { figure: "Sentetik", title: "Misk artık hayvanlardan elde edilmiyor", text: "Misk bir zamanlar misk geyiğinden elde edilirdi. Günümüzde parfümlerde kullanılan misklerin tamamı laboratuvarda üretilir ve hayvan dostudur." },
        { figure: "Dakikalar", title: "Kendi parfümünüzü neden bir süre sonra duymazsınız?", text: "Burnumuz sürekli aynı kokuya maruz kaldığında ona alışır ve sinyali azaltır. Buna koku adaptasyonu denir. Parfümünüz hâlâ oradadır; çevrenizdekiler onu duymaya devam eder." },
        { figure: "Bir kısım insan", title: "Bazı kokuları hiç duymayanlar var", text: "Bazı insanlar belirli koku moleküllerini algılayamaz; buna özgül anozmi denir. Örneğin bazı odunsu ve misksi moleküller kimi insanlara çok belirgin, kimilerine ise neredeyse kokusuz gelir." },
        { figure: "Ten", title: "Aynı parfüm herkeste farklı kokar", text: "Cildin yağ oranı, nemi ve sıcaklığı parfümün nasıl buharlaşacağını değiştirir. Bu yüzden bir kokuyu almadan önce mutlaka kendi teninizde denemek gerekir." },
        { figure: "Hafıza", title: "Koku, anılara giden en kısa yoldur", text: "Koku sinyalleri beyinde duygu ve hafızayla ilgili bölgelere diğer duyulardan daha doğrudan ulaşır. Bir kokunun yıllar önceki bir anıyı aniden canlandırması bundandır." },
        { figure: "Burun", title: "Parfümcülere neden burun denir?", text: "Parfüm yaratan uzmanlara parfümeride burun anlamına gelen bir unvan verilir. Bir burun, yıllar süren eğitimle binlerce hammaddeyi kokusundan tanımayı öğrenir." },
      ] },
      { t: "h2", id: "kahve", text: "Peki kahve çekirdeği burnu dinlendirir mi?" },
      { t: "p", text: "Parfüm mağazalarında sıkça görülen kahve çekirdeği kaseleri, burnun koku denemeleri arasında dinlenmesi için konur. Ancak bu yöntemin işe yaradığına dair güçlü bir kanıt yoktur. Uzmanlar, burnu dinlendirmenin en iyi yolunun birkaç dakika temiz havaya çıkmak ya da kendi teninizin kokusunu, örneğin bileğinizin iç kısmını koklamak olduğunu söyler." },
      { t: "callout", title: "Esans denerken küçük bir ipucu", text: "Aynı anda üç dörtten fazla kokuyu denemeyin. Burnunuz yorulduğunda kokular birbirine karışır ve doğru karar vermek zorlaşır." },
      { t: "h2", id: "son-soz", text: "Son söz" },
      { t: "p", text: "Bir şişe parfümün arkasında tonlarca çiçek, yıllarca kuruyan kökler, elle tozlanan orkideler ve laboratuvarda doğan moleküller vardır. Bir dahaki sefere sevdiğiniz kokuyu sıktığınızda, o küçük damlanın içindeki büyük emeği hatırlayın." },
      { t: "quote", text: "Koku, görünmeyen ama en uzun süre hatırlanan şeydir." },
    ],
  },
];

// Okuma süresi: dakikada yaklaşık 200 sözcük
export function readingMinutes(article) {
  const words = article.blocks
    .flatMap((b) => [b.text, b.title, ...(b.items ?? []).flatMap((i) => (typeof i === "string" ? [i] : [i.title, i.text]))])
    .filter(Boolean)
    .join(" ")
    .split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
}
