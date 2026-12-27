import { geist, geistMono } from "./fonts";
import { Providers } from "./providers";
import "./globals.css";
import { motto } from "@/data/site";

export const metadata = {
  title: `Esans Satış · ${motto}`,
  description: `${motto}. Saf parfüm, kolonya ve oda kokusu esansları; seyreltilmemiş, belgeleri açık.`,
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="tr"
      suppressHydrationWarning
      className={`${geist.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans text-body">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
