import { formatPrice, formatGrams } from "@/lib/format";

// Kartlarda ₺ işareti rakamlardan bir kademe küçük yazılır; tutar ile işaret arasında bölünmez boşluk kalır
function Amount({ value }) {
  const number = formatPrice(value).replace(/\s₺$/, "");
  return (
    <span className="whitespace-nowrap">
      {number}{" "}<span className="text-label">₺</span>
    </span>
  );
}

// Kartlarda gösterilen fiyat 30 gr fiyatıdır (site-scope §6).
// Fiyat alanı her kartta iki satırdır, böylece indirimli kart uzamaz:
// üstte küçük ve soluk gramaj (indirimdeyse yanında üstü çizili normal fiyat), altta geçerli fiyat.
export function ProductPrice({ price, oldPrice, grams = 30 }) {
  return (
    <div className="flex flex-col">
      <p className="data whitespace-nowrap text-label text-fg-muted">
        {formatGrams(grams)}
        {oldPrice && (
          <>
            {" · "}
            <span className="line-through"><span className="sr-only">Eski fiyat: </span><Amount value={oldPrice} /></span>
          </>
        )}
      </p>
      <p className={`data text-data ${oldPrice ? "text-danger" : "text-fg"}`}>
        {oldPrice && <span className="sr-only">İndirimli fiyat: </span>}
        <Amount value={price} />
      </p>
    </div>
  );
}
