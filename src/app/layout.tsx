import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import JsonLd from "@/components/JsonLd";
import { config } from "@/lib/config";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: "Dian Smart Courses - Platform Bimbingan Belajar Terpercaya",
  description:
    "Platform les bimbingan belajar online dan offline dengan pengajar berpengalaman. SD, SMP, SMA, TKA & UTBK, Umum & Bahasa. Hubungi via WhatsApp sekarang!",
  keywords: [
    "les privat",
    "bimbingan belajar",
    "les SD",
    "les SMP",
    "les SMA",
    "kursus bahasa inggris",
    "TOEFL",
    "les online",
    "bimbingan belajar online",
  ],
  metadataBase: new URL(config.siteUrl),
  alternates: { canonical: config.siteUrl },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "id_ID",
    title: config.siteName,
    description:
      "Les privat & kelompok untuk SD, SMP, SMA, TKA & UTBK, Umum & Bahasa. Pengajar berpengalaman. Pendaftaran mudah via WhatsApp.",
    url: config.siteUrl,
    siteName: config.siteName,
  },
  icons: [{ rel: "icon", url: "/logo.jpeg" }],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${inter.variable} ${poppins.variable}`}>
      <body className="bg-slate-50">
        {children}
        <JsonLd />
      </body>
    </html>
  );
}
