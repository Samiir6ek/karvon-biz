import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { UzbekIkatMedallions } from "@/components/UzbekPatterns";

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
    "Cambridge A-Level va IB standartlari asosida o‘zbek tilidagi bepul biznes darslari va 24 ta real kompaniya tahlili.",
  openGraph: {
    title: "Karvon — Xalqaro biznes ta’limi har bir o‘zbek o‘quvchisi uchun",
    description:
      "Cambridge A-Level va IB standartlari asosida o‘zbek tilidagi bepul biznes darslari va 24 ta real kompaniya tahlili.",
  },
  verification: {
    google: "cVN39U-uOlWasNH3h-CGGWNRtSEH_mNoln_wbCBn0fs",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="uz"
      className={`${jakarta.variable} ${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-(--color-sand)">
        <div className="relative min-h-screen w-full overflow-x-clip bg-[#FAF6F0]">
          <UzbekIkatMedallions side="left" className="z-0 opacity-75" />
          <UzbekIkatMedallions side="right" className="z-0 opacity-75" />
          <div className="relative z-10 flex min-h-screen flex-col">
            <Navbar />
            <main className="relative z-10 flex-1">{children}</main>
            <Footer />
          </div>
        </div>
        <Analytics />
      </body>
    </html>
  );
}
