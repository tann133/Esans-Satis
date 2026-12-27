const priceFormatter = new Intl.NumberFormat("tr-TR", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const ratingFormatter = new Intl.NumberFormat("tr-TR", {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});

const countFormatter = new Intl.NumberFormat("tr-TR");

// Fiyat ile ₺ arasında bölünmez boşluk
export const formatPrice = (value) => `${priceFormatter.format(value)} ₺`;
export const formatGrams = (grams) => `${grams} gr`;
export const formatPricePerGram = (value) => `1 gr = ${formatPrice(value)}`;
export const formatPercent = (value) => `%${Math.round(value)}`;
export const formatRating = (value) => ratingFormatter.format(value);
export const formatCount = (value) => countFormatter.format(value);

// Hesaplayıcı: ondalıklı miktarlar (12,35 gr · 14,2 ml · %18,5)
const amountFormatter = (digits) => new Intl.NumberFormat("tr-TR", { minimumFractionDigits: digits, maximumFractionDigits: digits });
export const formatAmount = (value, unit, digits = 2) => `${amountFormatter(digits).format(value)} ${unit}`;
export const formatPercentPrecise = (value, digits = 1) => `%${new Intl.NumberFormat("tr-TR", { maximumFractionDigits: digits }).format(value)}`;
export const formatDensity = (value) => `${amountFormatter(3).format(value)} g/ml`;
