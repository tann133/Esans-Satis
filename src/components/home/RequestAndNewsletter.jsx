import { Button } from "@/components/ui/Button";

const input = "h-12 w-full border border-line-strong bg-surface px-4 text-body text-fg placeholder:text-fg-muted";

function Field({ id, label, ...props }) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-small font-medium">{label}</label>
      <input id={id} name={id} className={input} {...props} />
    </div>
  );
}

// Formlar henüz bir yere gönderilmiyor; Supabase bağlanınca server action eklenecek
export function RequestAndNewsletter() {
  return (
    <section className="border-t border-line">
      <div className="site-container section-y grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-24">
        <form id="esans-talebi" className="flex max-w-form scroll-mt-(--sticky-top) flex-col gap-5">
          <div className="flex flex-col gap-2">
            <p className="eyebrow">Esans talebi</p>
            <h2 className="text-h2">Aradığınız parfüm yok mu?</h2>
            <p className="text-body text-fg-secondary">Muadilini getirelim; eklendiğinde size haber verelim.</p>
          </div>
          <Field id="request-perfume" label="Parfüm adı ve markası" placeholder="ör. Tom Ford Bitter Peach" required />
          <Button type="submit" className="mt-3 w-full sm:w-auto sm:self-start">Talep gönder</Button>
          {/* Talep yalnızca üyeler için; bilgilendirme hesaptaki iletişim bilgilerine gider. Giriş kontrolü üyelik gelince eklenecek. */}
          <p className="text-small text-fg-secondary">
            Talep göndermek için <a href="/giris" className="text-primary underline decoration-1 underline-offset-4 transition-colors duration-150 ease-enter hover:text-primary-hover">giriş yapmanız</a> gerekir.
            Muadil eklendiğinde kayıtlı telefon numaranız veya e-posta adresiniz üzerinden bilgilendirileceksiniz.
          </p>
        </form>

        <form className="flex max-w-form flex-col gap-5">
          <div className="flex flex-col gap-2">
            <p className="eyebrow">Bülten</p>
            <h2 className="text-h2">Yeni çıkan esanslardan haberdar olun</h2>
            <p className="text-body text-fg-secondary">Ayda en fazla iki e-posta. İstediğiniz zaman ayrılabilirsiniz.</p>
          </div>
          <Field id="newsletter-email" label="E-posta" type="email" autoComplete="email" required />
          <label className="flex min-h-11 items-start gap-3 text-small text-fg-secondary">
            <input type="checkbox" name="consent" required className="mt-1 size-4 accent-primary" />
            <span>
              Ticari elektronik ileti almayı kabul ediyorum.{" "}
              <a href="/ticari-ileti" className="text-primary transition-colors duration-150 ease-enter hover:text-primary-hover">Onay metni</a>
            </span>
          </label>
          <Button type="submit" variant="secondary" className="mt-3 w-full sm:w-auto sm:self-start">Abone ol</Button>
        </form>
      </div>
    </section>
  );
}
