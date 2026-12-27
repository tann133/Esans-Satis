"use server";
import { queryReviews } from "./reviews";

// Puan filtresi, sıralama ve sayfa değişiminde yorumlar sayfa yeniden kurulmadan buradan alınır
export async function fetchReviews(state) {
  return queryReviews(state);
}
