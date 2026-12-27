// Supabase bağlantı bilgileri. Vercel'in Supabase entegrasyonu anahtarı ANON_KEY adıyla ekler;
// iki ad da kabul edilir.
export const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
export const supabaseKey =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
