import { LegalPage } from "@/components/legal/LegalPage";
import { company, contact } from "@/data/site";

export const metadata = {
  title: "KVKK aydınlatma metni",
  description: "Kişisel verilerinizin hangi amaçlarla işlendiği, kimlere aktarıldığı ve haklarınız.",
};

const sections = [
  {
    title: "Veri sorumlusu",
    body: [
      `6698 sayılı Kişisel Verilerin Korunması Kanunu (“KVKK”) uyarınca kişisel verileriniz, veri sorumlusu sıfatıyla ${company.name} (“${company.brand}”) tarafından aşağıda açıklanan kapsamda işlenir.`,
    ],
  },
  {
    title: "İşlenen kişisel veriler",
    table: {
      head: ["Veri kategorisi", "Örnekler"],
      rows: [
        ["Kimlik", "Ad, soyad; kurumsal faturada vergi numarası"],
        ["İletişim", "Telefon numarası, e-posta adresi, teslimat ve fatura adresi"],
        ["Müşteri işlem", "Sipariş, sepet, favori, stok ve esans talepleri, yorumlar"],
        ["Finans", "Fatura bilgileri, ödeme tutarı. Kart bilgileri sitemizde saklanmaz; doğrudan ödeme kuruluşu tarafından işlenir"],
        ["İşlem güvenliği", "IP adresi, oturum ve giriş kayıtları, SMS doğrulama kayıtları"],
        ["Pazarlama", "Ticari ileti onayı ve bildirim tercihleri"],
      ],
    },
  },
  {
    title: "İşleme amaçları ve hukuki sebepler",
    list: [
      "Siparişinizin alınması, hazırlanması, kargoya verilmesi ve faturalandırılması: sözleşmenin kurulması ve ifası (KVKK m. 5/2-c)",
      "Fatura, muhasebe ve yasal saklama yükümlülüklerinin yerine getirilmesi: hukuki yükümlülük (m. 5/2-ç)",
      "Üyelik, giriş doğrulaması ve hesap güvenliği: sözleşmenin ifası ve meşru menfaat (m. 5/2-c, f)",
      "Talep, şikâyet ve sorularınızın yanıtlanması; iade ve değişim süreçleri: sözleşmenin ifası ve meşru menfaat",
      "Stok veya esans talebinizle ilgili bildirim gönderilmesi: talebinize bağlı olarak sözleşmenin ifası",
      "Kampanya ve bülten iletileri gönderilmesi: yalnızca açık onayınızla (ticari elektronik ileti onayı)",
      "Site güvenliği, hata tespiti ve hizmet kalitesinin iyileştirilmesi: meşru menfaat (m. 5/2-f)",
    ],
  },
  {
    title: "Toplama yöntemi",
    body: [
      "Kişisel verileriniz; internet sitemizdeki üyelik, sipariş, iletişim, talep ve yorum formları, çerezler, e-posta, telefon ve WhatsApp kanallarıyla elektronik ortamda, otomatik veya kısmen otomatik yollarla toplanır.",
    ],
  },
  {
    title: "Aktarım",
    body: ["Kişisel verileriniz yalnızca yukarıdaki amaçlar için gerekli olduğu ölçüde şu taraflara aktarılabilir:"],
    list: [
      "Kargo ve lojistik firmaları (teslimat için)",
      "Ödeme kuruluşları ve bankalar (ödeme için)",
      "SMS ve e-posta hizmet sağlayıcıları, İleti Yönetim Sistemi (bildirim ve doğrulama için)",
      "Barındırma, yazılım ve bilgi teknolojisi hizmet sağlayıcıları",
      "Mali müşavir ve hukuk danışmanları",
      "Kanunen yetkili kamu kurum ve kuruluşları (talep halinde)",
    ],
    after: "Hizmet sağlayıcılarından bazılarının sunucuları yurt dışında bulunabilir. Bu durumda aktarım, KVKK'nın 9. maddesinde öngörülen güvencelere uygun olarak yapılır.",
  },
  {
    title: "Saklama süresi",
    body: [
      "Kişisel verileriniz, işleme amacının gerektirdiği süre ve ilgili mevzuatta öngörülen saklama süreleri boyunca saklanır. Örneğin fatura ve sipariş kayıtları vergi mevzuatı gereği 10 yıl saklanır. Süre sona erdiğinde veriler silinir, yok edilir veya anonim hale getirilir.",
    ],
  },
  {
    title: "Haklarınız",
    body: ["KVKK'nın 11. maddesi uyarınca:"],
    list: [
      "Kişisel verilerinizin işlenip işlenmediğini öğrenme ve işlenmişse buna ilişkin bilgi talep etme",
      "İşlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme",
      "Yurt içinde veya yurt dışında aktarıldığı üçüncü kişileri bilme",
      "Eksik veya yanlış işlenmişse düzeltilmesini isteme",
      "Kanundaki şartlar çerçevesinde silinmesini veya yok edilmesini isteme",
      "Düzeltme, silme ve yok etme işlemlerinin aktarıldığı üçüncü kişilere bildirilmesini isteme",
      "Otomatik sistemlerle analiz edilmesi sonucu aleyhinize bir sonuç çıkmasına itiraz etme",
      "Kanuna aykırı işleme nedeniyle zarara uğramanız halinde zararın giderilmesini talep etme",
    ],
  },
  {
    title: "Başvuru",
    body: [
      `Haklarınızı kullanmak için başvurunuzu kimliğinizi doğrulayacak bilgilerle birlikte ${contact.email} adresine, KEP adresimize (${company.kep}) veya yazılı olarak şirket adresimize iletebilirsiniz.`,
      "Başvurunuz en geç 30 gün içinde ücretsiz olarak sonuçlandırılır. İşlemin ayrıca bir maliyet gerektirmesi halinde Kişisel Verileri Koruma Kurulu'nca belirlenen tarife uygulanabilir.",
    ],
  },
];

export default function KvkkPage() {
  return <LegalPage title="KVKK aydınlatma metni" updated="27 Aralık 2026" sections={sections} />;
}
