import { LegalPage } from "@/components/legal/LegalPage";
import { company } from "@/data/site";

export const metadata = {
  title: "Çerez politikası",
  description: "Sitemizde hangi çerezlerin hangi amaçla kullanıldığı ve tercihlerinizi nasıl yönetebileceğiniz.",
};

const sections = [
  {
    title: "Çerez nedir?",
    body: [
      "Çerezler, bir internet sitesini ziyaret ettiğinizde tarayıcınıza kaydedilen küçük metin dosyalarıdır. Benzer amaçla tarayıcının yerel depolama alanı (localStorage) da kullanılabilir. Bu politikada ikisi birlikte “çerez” olarak anılır.",
      `Bu politika, ${company.name} (“${company.brand}”) tarafından işletilen internet sitesinde kullanılan çerezleri açıklar.`,
    ],
  },
  {
    title: "Kullandığımız çerezler",
    table: {
      head: ["Tür", "Amaç", "Onay"],
      rows: [
        ["Zorunlu", "Sepet, oturum ve giriş, güvenlik, çerez tercihinizin hatırlanması", "Gerekmez"],
        ["İşlevsel", "Tema (açık/koyu), favoriler, görünüm ve filtre tercihleri", "Gerekmez"],
        ["Analitik", "Ziyaret sayıları ve sitenin nasıl kullanıldığına dair toplu istatistikler", "Gerekir"],
        ["Pazarlama", "İlgi alanlarınıza uygun reklam ve kampanyaların gösterilmesi", "Gerekir"],
      ],
    },
    after: "Zorunlu ve işlevsel çerezler sitenin çalışması ve istediğiniz hizmetin sunulması için gereklidir. Analitik ve pazarlama çerezleri yalnızca “Kabul et” seçeneğiyle onay vermeniz halinde kullanılır.",
  },
  {
    title: "Süreleri",
    list: [
      "Oturum çerezleri: tarayıcıyı kapattığınızda silinir",
      "Kalıcı çerezler: amacına göre belirli bir süre (en fazla 12 ay) veya siz silene kadar saklanır",
    ],
  },
  {
    title: "Hukuki sebep",
    body: [
      "Zorunlu ve işlevsel çerezlerle elde edilen veriler, KVKK'nın 5/2-c (sözleşmenin ifası) ve 5/2-f (meşru menfaat) hükümlerine dayanılarak işlenir. Analitik ve pazarlama çerezleri ise yalnızca açık rızanıza dayanır. Ayrıntılar için KVKK aydınlatma metnini inceleyebilirsiniz.",
    ],
  },
  {
    title: "Tercihlerinizi yönetme",
    body: [
      "Siteye ilk girişinizde gösterilen bildirimden “Reddet” veya “Kabul et” seçeneğini seçebilirsiniz. Reddetmeniz sitenin temel işlevlerini etkilemez.",
      "Verdiğiniz onayı istediğiniz zaman geri alabilirsiniz: tarayıcınızın ayarlarından bu siteye ait çerezleri ve site verilerini silmeniz halinde bildirim yeniden gösterilir. Tarayıcınızın ayarlarından çerezleri tamamen de engelleyebilirsiniz; bu durumda sepet ve giriş gibi bazı özellikler çalışmayabilir.",
    ],
  },
];

export default function CookiePolicyPage() {
  return <LegalPage title="Çerez politikası" updated="27 Aralık 2026" sections={sections} />;
}
