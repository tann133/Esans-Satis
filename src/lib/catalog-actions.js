"use server";
import { countCatalog, queryCatalog } from "./catalog";

// Mobil filtre çekmecesindeki "N sonucu göster" düğmesi için: seçimler uygulanmadan sonuç sayısı
export async function countResults(state, preset) {
  return countCatalog(state, preset);
}

// Filtre, sıralama ve sayfa değişiminde sonuçlar sayfa yeniden kurulmadan buradan alınır
export async function fetchCatalog(state, preset) {
  const result = await queryCatalog(state, preset);
  return { result };
}
