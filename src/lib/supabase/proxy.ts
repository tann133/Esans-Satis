import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { supabaseUrl, supabaseKey } from "./env";

export async function updateSession(request: NextRequest) {
  let response = NextResponse.next({ request });

  // Ortam değişkenleri tanımlı değilse (ör. Vercel'e eklenmemişse) oturum yenilenmez; site yine açılır.
  if (!supabaseUrl || !supabaseKey) {
    return response;
  }

  const supabase = createServerClient(
    supabaseUrl!,
    supabaseKey!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
          response = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  // Oturumu yeniler; bu çağrı ile createServerClient arasına kod eklemeyin.
  await supabase.auth.getClaims();

  return response;
}
