import Link from "next/link";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { company, contact } from "@/data/site";

export const metadata = {
  title: "Ticari elektronik ileti onay metni",
  description: "Kampanya, yeni esans ve bülten iletileri için verdiğiniz onayın kapsamı ve onayı nasıl geri alabileceğiniz.",
};

const sections = [
  {
    title: "Onayın kapsamı",
    body: [
      `Bu metni onaylayarak ${company.name} (“${company.brand}”) tarafından; kampanya, indirim, yeni çıkan ve kataloğa eklenen esanslar, duyurular ve bülten içerikleri hakkında tanıtım amaçlı ticari elektronik ileti gönderilmesine izin vermiş olursunuz.`,
      "İletiler, tercihinize göre e-posta, SMS ve telefon araması kanallarından gönderilebilir.",
    ],
  },
  {
    title: "Yasal dayanak",
    body: [
      "Bu onay, 6563 sayılı Elektronik Ticaretin Düzenlenmesi Hakkında Kanun ve Ticari İletişim ve Ticari Elektronik İletiler Hakkında Yönetmelik kapsamında alınır. Onayınız İleti Yönetim Sistemi'ne (İYS) kaydedilir.",
      "Siparişiniz, kargonuz, stok talebiniz veya üyeliğinizle ilgili bilgilendirme iletileri ticari ileti sayılmaz; bu onayı vermeseniz de gönderilir.",
    ],
  },
  {
    title: "Onayı geri alma",
    body: [
      "Onayınızı istediğiniz zaman, gerekçe göstermeden ve ücretsiz olarak geri alabilirsiniz:",
    ],
    list: [
      "Her e-postanın altındaki “Abonelikten çık” bağlantısıyla",
      "SMS'lerde belirtilen ret yöntemiyle",
      "Hesabım sayfasındaki bildirim tercihlerinden",
      "İYS üzerinden (iys.org.tr veya e-Devlet)",
      `${contact.email} adresine e-posta göndererek`,
    ],
    after: "Ret talebiniz en geç 3 iş günü içinde işleme alınır ve bu sürenin sonunda size ticari ileti gönderilmez.",
  },
  {
    title: "Kişisel veriler",
    body: [
      "İletişim bilgileriniz yalnızca bu metinde belirtilen amaçlarla ve 6698 sayılı Kişisel Verilerin Korunması Kanunu'na uygun olarak işlenir. Ayrıntılar için KVKK aydınlatma metnini inceleyebilirsiniz.",
    ],
  },
];

export default function CommercialConsentPage() {
  return (
    <div className="site-container">
      <Breadcrumb items={[{ label: "Ana sayfa", href: "/" }, { label: "Ticari elektronik ileti onay metni" }]} />
      <article className="mx-auto flex max-w-prose flex-col gap-12 pb-24 pt-10">
        <header className="flex flex-col gap-3">
          <p className="eyebrow">Yasal</p>
          <h1 className="text-h1">Ticari elektronik ileti onay metni</h1>
          <p className="text-small text-fg-muted">Son güncelleme: 27 Aralık 2026</p>
        </header>

        <div className="flex flex-col gap-10 text-article">
          {sections.map((s) => (
            <section key={s.title} className="flex flex-col gap-4">
              <h2 className="text-h2">{s.title}</h2>
              {s.body.map((p) => <p key={p}>{p}</p>)}
              {s.list && (
                <ul className="flex list-disc flex-col gap-2 pl-6">
                  {s.list.map((li) => <li key={li}>{li}</li>)}
                </ul>
              )}
              {s.after && <p>{s.after}</p>}
            </section>
          ))}

          <section className="flex flex-col gap-4">
            <h2 className="text-h2">İletişim</h2>
            <dl className="grid grid-cols-1 gap-x-6 gap-y-2 text-body md:grid-cols-4">
              <dt className="text-fg-secondary">Unvan</dt><dd className="md:col-span-3">{company.name}</dd>
              <dt className="text-fg-secondary">MERSİS</dt><dd className="data md:col-span-3">{company.mersis}</dd>
              <dt className="text-fg-secondary">Adres</dt><dd className="md:col-span-3">{company.address}</dd>
              <dt className="text-fg-secondary">KEP</dt><dd className="md:col-span-3">{company.kep}</dd>
              <dt className="text-fg-secondary">E-posta</dt><dd className="md:col-span-3">{contact.email}</dd>
              <dt className="text-fg-secondary">Telefon</dt><dd className="data md:col-span-3">{contact.phone}</dd>
            </dl>
          </section>

          <p className="text-small text-fg-secondary">
            Sorularınız için <Link href="/iletisim" className="text-primary underline underline-offset-4 hover:text-primary-hover">iletişim sayfamızı</Link> kullanabilirsiniz.
          </p>
        </div>
      </article>
    </div>
  );
}
