import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter, JetBrains_Mono } from "next/font/google";
import { Analytics as VercelAnalytics } from "@vercel/analytics/next";
import Script from "next/script";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { UzbekIkatMedallions } from "@/components/UzbekPatterns";
import { Analytics } from "@/components/analytics/Analytics";
import { LanguageProvider } from "@/lib/i18n";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://karvon-biz.uz"),
  title: "Karvon — Xalqaro biznes ta’limi har bir o‘zbek o‘quvchisi uchun",
  description:
    "Karvon (karvon-biz.uz) — o‘zbek tilidagi bepul xalqaro biznes ta’limi platformasi: Cambridge A-Level (9609) va IB Business standartlari asosidagi 25 ta dars, 5 ta Bekat, kalkulyatorlar va 24 ta real kompaniya tahlili.",
  alternates: {
    canonical: "https://www.karvon-biz.uz",
  },
  openGraph: {
    title: "Karvon — Xalqaro biznes ta’limi har bir o‘zbek o‘quvchisi uchun",
    description:
      "Karvon (karvon-biz.uz) — o‘zbek tilidagi bepul xalqaro biznes ta’limi platformasi: Cambridge A-Level (9609) va IB Business standartlari asosidagi 25 ta dars, 5 ta Bekat, kalkulyatorlar va 24 ta real kompaniya tahlili.",
  },
  verification: {
    google: "cVN39U-uOlWasNH3h-CGGWNRtSEH_mNoln_wbCBn0fs",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48", type: "image/x-icon" },
      { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
      { url: "/icon-192x192.png", sizes: "192x192", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-icon.png",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "EducationalOrganization",
      name: "Karvon",
      alternateName: ["karvon-biz.uz", "Karvon Biznes Ta'limi"],
      url: "https://www.karvon-biz.uz",
      logo: "https://www.karvon-biz.uz/icon-192x192.png",
      description:
        "O‘zbek tilidagi bepul xalqaro biznes ta'limi platformasi — Cambridge A-Level (9609) va IB Business standartlari asosidagi 25 ta dars, 5 ta Bekat, kalkulyatorlar va real kompaniyalar tahlili.",
      inLanguage: "uz",
      areaServed: { "@type": "Country", name: "Uzbekistan" },
      sameAs: ["https://t.me/karvon_biz", "https://www.instagram.com/karvon.biz/"],
    },
    {
      "@type": "WebSite",
      name: "Karvon",
      url: "https://www.karvon-biz.uz",
      inLanguage: "uz",
      description:
        "Bilim bilan boshlangan yo‘l — o‘zbek o‘quvchilari uchun bepul biznes va menejment ta'limi.",
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="uz"
      className={`${jakarta.variable} ${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-(--color-sand)">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <LanguageProvider>
          <div className="relative min-h-screen w-full overflow-x-clip bg-[#FAF6F0]">
            <UzbekIkatMedallions side="left" className="z-0 opacity-75" />
            <UzbekIkatMedallions side="right" className="z-0 opacity-75" />
            <div className="relative z-10 flex min-h-screen flex-col">
              <Navbar />
              <main className="relative z-10 flex-1">{children}</main>
              <Footer />
            </div>
          </div>
        </LanguageProvider>
        <Analytics />
        <VercelAnalytics />
        <Script
          src="https://static.cloudflareinsights.com/beacon.min.js"
          strategy="afterInteractive"
          type="module"
          data-cf-beacon='{"token": "b5526ef946ca47e892c92e85cf44d961"}'
        />
      </body>
    </html>
  );
}
