import { note, variant } from "./notes-build";
import notesA from "./notes-a";
import notesB from "./notes-b";
import { notesC, variantsC } from "./notes-c";
import { noteSources } from "./notes-sources";

// Nota sözlüğü içeriği. Nota görselleri yok; sayfalar metin ağırlıklıdır.
// slug, katalogdaki ürünlerin `notes` alanıyla aynıdır (data/catalog.js → noteOptions).

export const noteFamilies = [
  { value: "narenciye", label: "Narenciye", text: "Parlak, ferah ve uçucu; açılışın enerjisi." },
  { value: "aromatik", label: "Aromatik", text: "Otsu ve temiz; lavanta, adaçayı ve biberiye gibi." },
  { value: "baharatli", label: "Baharatlı", text: "Sıcak veya serin; kokuya canlılık ve derinlik katar." },
  { value: "ciceksi", label: "Çiçeksi", text: "Parfümeriğin kalbi; yumuşak, zarif veya yoğun." },
  { value: "meyvemsi", label: "Meyvemsi", text: "Tatlı ve sulu; kokuya neşe katar." },
  { value: "odunsu", label: "Odunsu", text: "Kuru, sıcak ve kalıcı; kokunun omurgası." },
  { value: "gurme", label: "Gurme", text: "Vanilya, kahve ve tatlı notalar; sarmalayıcı ve sıcak." },
  { value: "amber", label: "Amber ve reçine", text: "Yoğun, sıcak ve parlak; uzun süre kalır." },
  { value: "misk", label: "Misk", text: "Temiz ten kokusu; diğer notaları yumuşatıp birleştirir." },
  { value: "deri-tutun", label: "Deri ve tütün", text: "Dumanlı, kuru ve karakterli." },
  { value: "yesil", label: "Yeşil", text: "Kesilmiş çimen, taze yaprak ve çay; doğal ve canlı." },
  { value: "sucul", label: "Deniz ve su", text: "Deniz esintisi, tuz ve temiz hava; ferah ve berrak." },
  { value: "mineral", label: "Mineral", text: "Islak taş, kum ve çakmak taşı; serin ve modern." },
  { value: "pudrali", label: "Pudralı", text: "Yüz pudrası gibi yumuşak, zarif ve nostaljik." },
  { value: "aldehitli", label: "Aldehitli", text: "Köpüklü, parlak ve sabunumsu; klasik parfümlerin ışıltısı." },
];

export const layers = {
  top: { label: "Üst nota", plural: "Üst notalar", duration: "İlk 15–30 dakika", text: "Parfümü sıktığınızda ilk hissedilen, en uçucu notalardır. Kokunun ilk izlenimini oluşturur ve hızla yerini kalp notalarına bırakır." },
  heart: { label: "Kalp notası", plural: "Kalp notaları", duration: "30 dakika – 4 saat", text: "Üst notalar uçtuktan sonra ortaya çıkar ve kokunun karakterini belirler. Parfümün asıl kimliği buradadır." },
  base: { label: "Alt nota", plural: "Alt notalar", duration: "4 saat ve sonrası", text: "En ağır ve en kalıcı notalardır. Kokunun tende saatlerce kalan izini oluşturur ve diğer notaları sabitler." },
};

const baseNotes = [
  {
    slug: "bergamot", name: "Bergamot", family: "narenciye", layer: "top",
    source: "Bergamot portakalının (Citrus bergamia) kabuğu", origin: "İtalya, Calabria", method: "Soğuk sıkım",
    character: ["Ferah", "Hafif acımsı", "Çiçeksi narenciye"],
    summary: "Limondan daha yumuşak, hafif çiçeksi bir narenciye. Parfümeride en çok kullanılan açılış notalarından biridir.",
    description: [
      "Bergamot, kolonyanın doğuşundan bu yana parfümerinin vazgeçilmezi. Kabuktan soğuk sıkımla elde edilen yağ, limonun keskinliğini taşımaz; bunun yerine hafif acımsı, neredeyse çiçeksi bir parlaklık verir.",
      "Hem erkek hem kadın parfümlerinde açılışı aydınlatmak için kullanılır. Odunsu ve aromatik notalarla birleştiğinde klasik fougère ve chypre kokularının temelini oluşturur.",
    ],
    pairsWith: ["lavanta", "vetiver", "paculi", "misk"],
    seasons: ["İlkbahar", "Yaz"],
  },
  {
    slug: "limon", name: "Limon", family: "narenciye", layer: "top",
    source: "Limon (Citrus limon) kabuğu", origin: "İtalya, İspanya, Arjantin", method: "Soğuk sıkım",
    character: ["Keskin", "Temiz", "Enerjik"],
    summary: "En parlak ve en keskin narenciye notası. Kokuya anında temizlik ve enerji katar.",
    description: [
      "Limon, kolonyaların ve yaz parfümlerinin klasik açılışıdır. Çok uçucu olduğu için tek başına kısa sürer; bu yüzden genellikle misk ve odunsu notalarla sabitlenir.",
      "Türk kolonyası geleneğinin de temel taşıdır. Hafif ve ferah bir koku istendiğinde ilk tercih edilen notalardandır.",
    ],
    pairsWith: ["bergamot", "lavanta", "vetiver", "misk"],
    seasons: ["Yaz"],
  },
  {
    slug: "mandalina", name: "Mandalina", family: "narenciye", layer: "top",
    source: "Mandalina (Citrus reticulata) kabuğu", origin: "İtalya, Brezilya", method: "Soğuk sıkım",
    character: ["Tatlı", "Sulu", "Neşeli"],
    summary: "Narenciyelerin en tatlısı. Portakaldan yumuşak, limondan sıcak bir açılış verir.",
    description: [
      "Mandalina, narenciyenin parlaklığını meyvemsi bir tatlılıkla birleştirir. Hem çocuksu bir neşe hem de sofistike bir yumuşaklık katabildiği için geniş bir kullanım alanı vardır.",
      "Gurme ve çiçeksi parfümlerde açılışı tatlandırmak için, erkek parfümlerinde ise bergamotun yanında daha sıcak bir parlaklık için kullanılır.",
    ],
    pairsWith: ["bergamot", "amber", "vanilya", "portakal-cicegi"],
    seasons: ["İlkbahar", "Yaz"],
  },
  {
    slug: "pembe-biber", name: "Pembe biber", family: "baharatli", layer: "top",
    source: "Pembe biber ağacının (Schinus molle) meyvesi", origin: "Peru, Madagaskar", method: "Buhar distilasyonu",
    character: ["Pırıltılı", "Hafif baharatlı", "Gülümsü"],
    summary: "Gerçek biber kadar acı değil; pırıltılı, hafif tatlı ve gülümsü bir baharat.",
    description: [
      "Pembe biber, modern parfümerinin sevilen baharatıdır. Karabiberin sertliği yerine köpüklü bir parlaklık ve hafif gül tonu taşır.",
      "Çiçeksi kadın parfümlerine canlılık, odunsu kokulara ise modern bir dokunuş katmak için kullanılır.",
    ],
    pairsWith: ["gul", "paculi", "bergamot", "lavanta"],
    seasons: ["İlkbahar", "Sonbahar"],
  },
  {
    slug: "lavanta", name: "Lavanta", family: "aromatik", layer: "heart",
    source: "Lavanta (Lavandula angustifolia) çiçekli dalları", origin: "Fransa, Provence; Türkiye, Isparta", method: "Buhar distilasyonu",
    character: ["Temiz", "Otsu", "Sakinleştirici"],
    summary: "Hem çiçeksi hem otsu; temizlik hissinin simgesi ve erkek parfümlerinin klasik kalbi.",
    description: [
      "Lavanta, fougère ailesinin temel notasıdır. Taze otsu yüzü kokuya temizlik verirken, tatlı ve hafif kamforlu yanı derinlik katar.",
      "Isparta lavantası dünyanın önemli üretim merkezlerindendir. Vanilya ve tonka ile birleştiğinde modern, sıcak erkek parfümlerinin imzasını oluşturur.",
    ],
    pairsWith: ["vanilya", "tonka", "bergamot", "sedir"],
    seasons: ["İlkbahar", "Sonbahar"],
  },
  {
    slug: "gul", name: "Gül", family: "ciceksi", layer: "heart",
    source: "Gül (Rosa damascena) yaprakları", origin: "Türkiye, Isparta; Bulgaristan", method: "Buhar distilasyonu ve ekstraksiyon",
    character: ["Zengin", "Romantik", "Hafif meyvemsi"],
    summary: "Çiçeklerin kraliçesi. Damask gülü, parfümeride en değerli ve en çok yönlü notalardandır.",
    description: [
      "Bir kilogram gül yağı için yaklaşık dört ton gül yaprağı gerekir. Isparta, dünya gül yağı üretiminin en önemli merkezlerinden biridir.",
      "Gül, tek başına romantik ve klasik; oud ve paçuli ile birleştiğinde ise koyu, gizemli ve oryantal bir karaktere bürünür.",
    ],
    pairsWith: ["oud", "paculi", "pembe-biber", "misk"],
    seasons: ["İlkbahar", "Sonbahar"],
  },
  {
    slug: "yasemin", name: "Yasemin", family: "ciceksi", layer: "heart",
    source: "Yasemin (Jasminum grandiflorum, J. sambac) çiçekleri", origin: "Hindistan, Mısır", method: "Ekstraksiyon",
    character: ["Yoğun", "Baş döndürücü", "Kremsi"],
    summary: "Gece açan çiçeklerin en yoğunu. Kadın parfümlerinin büyük çoğunluğunun kalbinde bulunur.",
    description: [
      "Yasemin çiçekleri sabahın erken saatlerinde, kokuları en yoğunken elle toplanır. Hem tatlı ve kremsi hem de hafif hayvansı bir derinliği vardır.",
      "Beyaz çiçek parfümlerinin temelidir. Az miktarı bile bir parfüme ışıltı ve hacim kazandırır.",
    ],
    pairsWith: ["gul", "vanilya", "amber", "misk"],
    seasons: ["İlkbahar", "Yaz"],
  },
  {
    slug: "iris", name: "İris", family: "ciceksi", layer: "heart",
    source: "Süsen bitkisinin (Iris pallida) kökü", origin: "İtalya, Toskana", method: "Kökler 3 yıl kurutulduktan sonra distilasyon",
    character: ["Pudralı", "Kadifemsi", "Soğuk zarif"],
    summary: "Çiçekten değil kökten gelir. Pudralı ve zarif; parfümerinin en pahalı hammaddelerinden.",
    description: [
      "İris yağı, süsen köklerinin yıllarca kurutulmasıyla elde edilir; bu yüzden altından değerli sayılır. Kokusu pudralı, hafif havuçsu ve kadifemsi bir zarafet taşır.",
      "Hem kadın hem erkek parfümlerinde sofistike ve temiz bir his vermek için kullanılır.",
    ],
    pairsWith: ["vanilya", "vetiver", "lavanta", "misk"],
    seasons: ["Sonbahar", "Kış"],
  },
  {
    slug: "portakal-cicegi", name: "Portakal çiçeği", family: "ciceksi", layer: "heart",
    source: "Acı portakal ağacının (Citrus aurantium) çiçekleri", origin: "Tunus, Fas, Mısır", method: "Ekstraksiyon (absolü) ve distilasyon (neroli)",
    character: ["Aydınlık", "Ballı", "Temiz"],
    summary: "Narenciyenin ferahlığıyla beyaz çiçeğin zarafeti bir arada. Neroli ve absolü olarak iki yüzü vardır.",
    description: [
      "Aynı çiçekten distilasyonla daha yeşil ve ferah neroli, ekstraksiyonla daha ballı ve yoğun portakal çiçeği absolüsü elde edilir.",
      "Temizlik ve aydınlık hissi verir; hem kolonyalarda hem de zengin çiçeksi parfümlerde kullanılır.",
    ],
    pairsWith: ["mandalina", "yasemin", "misk", "vanilya"],
    seasons: ["İlkbahar", "Yaz"],
  },
  {
    slug: "sedir", name: "Sedir", family: "odunsu", layer: "base",
    source: "Sedir ve ardıç ağaçlarının odunu", origin: "ABD (Virginia), Fas (Atlas)", method: "Buhar distilasyonu",
    character: ["Kuru", "Kalemsi", "Sakin"],
    summary: "Kuru ve kalemsi bir odun kokusu. Parfümlere sağlam, temiz bir taban verir.",
    description: [
      "Sedir, kurşun kalem talaşını andıran kuru odunsu kokusuyla tanınır. Atlas sediri daha sıcak ve balsamik, Virginia sediri ise daha kuru ve keskindir.",
      "Neredeyse her parfüm ailesinde sabitleyici olarak kullanılır; özellikle erkek parfümlerinin omurgasını oluşturur.",
    ],
    pairsWith: ["vetiver", "lavanta", "bergamot", "amber"],
    seasons: ["Sonbahar", "Kış"],
  },
  {
    slug: "sandal-agaci", name: "Sandal ağacı", family: "odunsu", layer: "base",
    source: "Sandal ağacının (Santalum album) öz odunu", origin: "Hindistan, Avustralya", method: "Buhar distilasyonu",
    character: ["Kremsi", "Sütlü", "Sıcak"],
    summary: "Odunların en yumuşağı. Kremsi, sütlü ve tende uzun süre kalan sıcak bir taban.",
    description: [
      "Sandal ağacı, binlerce yıldır tütsü ve parfümde kullanılan kutsal bir hammaddedir. Ağacın yağ verebilmesi için onlarca yıl büyümesi gerekir.",
      "Yumuşak ve sarmalayıcı yapısı sayesinde çiçeksi, oryantal ve gurme parfümlerle kolayca birleşir.",
    ],
    pairsWith: ["gul", "vanilya", "amber", "seftali"],
    seasons: ["Sonbahar", "Kış"],
  },
  {
    slug: "vetiver", name: "Vetiver", family: "odunsu", layer: "base",
    source: "Vetiver otunun (Chrysopogon zizanioides) kökü", origin: "Haiti, Endonezya, Hindistan", method: "Buhar distilasyonu",
    character: ["Topraksı", "Dumanlı", "Yeşil"],
    summary: "Kökten gelen topraksı ve dumanlı bir odunsu nota. Zarif erkek parfümlerinin klasiği.",
    description: [
      "Vetiver kökleri yağmur sonrası toprağı, hafif dumanı ve kuru otları hatırlatır. Haiti vetiveri daha temiz ve yeşil, Endonezya vetiveri daha dumanlıdır.",
      "Narenciyelerle ferah ve şık, odunsu notalarla derin ve ciddi bir karakter kazanır.",
    ],
    pairsWith: ["bergamot", "sedir", "iris", "limon"],
    seasons: ["İlkbahar", "Sonbahar"],
  },
  {
    slug: "paculi", name: "Paçuli", family: "odunsu", layer: "base",
    source: "Paçuli bitkisinin (Pogostemon cablin) kurutulmuş yaprakları", origin: "Endonezya", method: "Buhar distilasyonu",
    character: ["Topraksı", "Kakaolu", "Koyu"],
    summary: "Koyu, topraksı ve hafif kakaolu. Chypre ve oryantal parfümlerin vazgeçilmez tabanı.",
    description: [
      "Paçuli yağı yaşlandıkça yumuşar ve değerlenir. Topraksı ve nemli orman tabanı kokusunun yanında tatlı, kakaomsu bir yüzü vardır.",
      "Modern parfümlerde genellikle arındırılmış haliyle, gül ve vanilya ile birlikte kullanılır.",
    ],
    pairsWith: ["gul", "bergamot", "vanilya", "amber"],
    seasons: ["Sonbahar", "Kış"],
  },
  {
    slug: "oud", name: "Oud", family: "odunsu", layer: "base",
    source: "Agar ağacının (Aquilaria) mantarla reçineleşen odunu", origin: "Kamboçya, Hindistan, Laos", method: "Buhar distilasyonu",
    character: ["Yoğun", "Hayvansı", "Dumanlı"],
    summary: "Dünyanın en değerli hammaddelerinden. Yoğun, reçineli ve hayvansı bir odun kokusu.",
    description: [
      "Oud, agar ağacının bir mantara karşı ürettiği koyu reçineden elde edilir. Doğal oud çok nadir ve pahalı olduğu için parfümlerde çoğunlukla sentetik yeniden yapılandırmaları kullanılır.",
      "Ortadoğu parfümeriğinin temelidir; gül ve safranla birleştiğinde klasik oryantal imzayı oluşturur.",
    ],
    pairsWith: ["gul", "amber", "deri", "sandal-agaci"],
    seasons: ["Kış"],
  },
  {
    slug: "vanilya", name: "Vanilya", family: "gurme", layer: "base",
    source: "Vanilya orkidesinin (Vanilla planifolia) kürlenmiş kapsülleri", origin: "Madagaskar, Tahiti", method: "Ekstraksiyon",
    character: ["Tatlı", "Kremsi", "Sarmalayıcı"],
    summary: "Parfümerinin en sevilen tatlı notası. Sıcak, kremsi ve sarmalayıcı.",
    description: [
      "Vanilya kapsülleri aylar süren bir kürleme ile kokusunu kazanır. Madagaskar vanilyası kremsi ve tatlı, Tahiti vanilyası daha çiçeksi ve meyvemsidir.",
      "Gurme parfümlerin temelidir; lavanta, tütün ve amber ile birleştiğinde hem kadın hem erkek parfümlerinde sıcak bir iz bırakır.",
    ],
    pairsWith: ["tonka", "lavanta", "tutun", "amber"],
    seasons: ["Sonbahar", "Kış"],
  },
  {
    slug: "amber", name: "Amber", family: "amber", layer: "base",
    source: "Labdanum, benzoin ve vanilyadan oluşan akor", origin: "Akor (doğada tek bir kaynağı yoktur)", method: "Harmanlama",
    character: ["Sıcak", "Reçineli", "Işıltılı"],
    summary: "Tek bir hammadde değil, reçinelerden oluşan sıcak bir akor. Oryantal parfümlerin kalbi.",
    description: [
      "Parfümeride amber, fosil reçine değil; labdanum, benzoin ve vanilya gibi sıcak malzemelerin harmanıdır. Sonuç tatlı, reçineli ve ışıltılı bir sıcaklıktır.",
      "Kış parfümlerinin ve oryantal kokuların temel taşıdır; kokuya hacim ve kalıcılık kazandırır.",
    ],
    pairsWith: ["vanilya", "oud", "sandal-agaci", "paculi"],
    seasons: ["Sonbahar", "Kış"],
  },
  {
    slug: "misk", name: "Misk", family: "misk", layer: "base",
    source: "Sentetik misk molekülleri", origin: "Sentetik", method: "Sentez",
    character: ["Temiz", "Yumuşak", "Ten gibi"],
    summary: "Temiz ten ve yıkanmış çamaşır hissi. Diğer notaları yumuşatıp birleştiren görünmez taban.",
    description: [
      "Geleneksel misk hayvansal kaynaklıydı; günümüzde parfümeride kullanılan misklerin tamamı sentetiktir ve hayvan dostudur.",
      "Kokuya yumuşaklık, kalıcılık ve 'ten kokusu' hissi verir. Neredeyse her parfümde az veya çok bulunur.",
    ],
    pairsWith: ["bergamot", "gul", "iris", "portakal-cicegi"],
    seasons: ["İlkbahar", "Yaz", "Sonbahar", "Kış"],
  },
  {
    slug: "deri", name: "Deri", family: "deri-tutun", layer: "base",
    source: "Huş katranı, safranal ve isobutil kinolin gibi malzemelerden akor", origin: "Akor", method: "Harmanlama",
    character: ["Dumanlı", "Kuru", "Karakterli"],
    summary: "Yeni deri ceket ve eldiven kokusu. Dumanlı, kuru ve güçlü bir karakter.",
    description: [
      "Deri notası, tarihte deri eldivenleri kokulandırma geleneğinden doğmuştur. Bugün huş katranı ve özel moleküllerle yeniden yapılandırılır.",
      "Odunsu ve çiçeksi notalara cesur bir derinlik katar; özellikle niş parfümlerde sık görülür.",
    ],
    pairsWith: ["oud", "sandal-agaci", "iris", "tutun"],
    seasons: ["Sonbahar", "Kış"],
  },
  {
    slug: "tutun", name: "Tütün", family: "deri-tutun", layer: "base",
    source: "Tütün yaprağı absolüsü", origin: "Balkanlar, ABD", method: "Ekstraksiyon",
    character: ["Ballı", "Kuru", "Dumanlı"],
    summary: "Kurutulmuş tütün yaprağının ballı, sıcak ve hafif dumanlı kokusu.",
    description: [
      "Tütün absolüsü, sigara dumanından çok kurutulmuş yaprağın ballı ve kuru meyvemsi kokusunu taşır.",
      "Vanilya ve tonka ile birleştiğinde kış parfümlerinin en sevilen sıcak kombinasyonlarından birini oluşturur.",
    ],
    pairsWith: ["vanilya", "tonka", "deri", "lavanta"],
    seasons: ["Kış"],
  },
  {
    slug: "tonka", name: "Tonka", family: "gurme", layer: "base",
    source: "Tonka ağacının (Dipteryx odorata) çekirdeği", origin: "Venezuela, Brezilya", method: "Ekstraksiyon",
    character: ["Badem", "Saman", "Tatlı"],
    summary: "Badem, vanilya ve kuru saman arasında tatlı ve sıcak bir çekirdek.",
    description: [
      "Tonka çekirdeği, kumarin adlı molekül sayesinde badem ve taze biçilmiş saman kokusu taşır. Vanilyadan daha kuru ve daha az şekerlidir.",
      "Lavanta ile birlikte fougère ailesinin temelini oluşturur; gurme ve oryantal parfümlerde sıcaklık verir.",
    ],
    pairsWith: ["lavanta", "vanilya", "tutun", "kahve"],
    seasons: ["Sonbahar", "Kış"],
  },
  {
    slug: "kahve", name: "Kahve", family: "gurme", layer: "heart",
    source: "Kavrulmuş kahve çekirdeği", origin: "Etiyopya, Brezilya", method: "CO₂ ekstraksiyonu",
    character: ["Kavrulmuş", "Acımsı", "Enerjik"],
    summary: "Taze kavrulmuş çekirdeğin acımsı ve enerjik kokusu. Gurme parfümlerin sevilen notası.",
    description: [
      "Kahve notası, kokuya hem tatlı parfümlerde dengeleyici bir acılık hem de gece parfümlerinde enerjik bir koyuluk katar.",
      "Vanilya, yasemin ve gül ile birleşerek modern gurme ve oryantal kokuların imzası olmuştur.",
    ],
    pairsWith: ["vanilya", "gul", "yasemin", "tonka"],
    seasons: ["Sonbahar", "Kış"],
  },
  {
    slug: "seftali", name: "Şeftali", family: "meyvemsi", layer: "top",
    source: "Akor (gama-undekalakton gibi laktonlar)", origin: "Akor", method: "Harmanlama",
    character: ["Kadifemsi", "Sulu", "Tatlı"],
    summary: "Olgun şeftalinin kadifemsi ve sulu tatlılığı. Kokuya yumuşak bir neşe katar.",
    description: [
      "Şeftaliden doğal yağ elde edilemediği için koku laktonlarla yeniden yapılandırılır. Sonuç tüylü kabuk ve olgun meyve hissi veren kadifemsi bir notadır.",
      "Chypre parfümlerinin klasik meyvesidir; günümüzde gurme ve odunsu kokularla da cesur biçimde birleştirilir.",
    ],
    pairsWith: ["sandal-agaci", "vanilya", "gul", "yasemin"],
    seasons: ["İlkbahar", "Yaz"],
  },
];

// Bütün notalar: temel liste + ek notalar. Aynı ad iki kez gelirse ilki geçerli olur.
const merged = new Map();
for (const n of [...baseNotes, ...notesA, ...notesB, ...notesC.map(note)]) {
  if (!merged.has(n.slug)) merged.set(n.slug, n);
}
// Menşeiye göre ayrılan notalar temel notanın bilgilerini alır
for (const [baseSlug, ...rest] of variantsC) {
  const base = merged.get(baseSlug);
  const v = base && variant(base, rest);
  if (v && !merged.has(v.slug)) merged.set(v.slug, v);
}

// Kaynak, menşei ve elde ediliş bilgisi ayrı dosyada tutulan notalar
for (const [slug, [source, origin, method]] of Object.entries(noteSources)) {
  const n = merged.get(slug);
  if (n) merged.set(slug, { ...n, source, origin, method });
}

export const notes = [...merged.values()];
