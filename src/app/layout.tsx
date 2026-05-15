import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { storeConfig } from "@/config/store";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  variable: "--font-cairo",
  display: "swap"
});

export const metadata: Metadata = {
  title: {
    default: `${storeConfig.logoText} | متجر إلكتروني عربي`,
    template: `%s | ${storeConfig.logoText}`
  },
  description: "قالب متجر إلكتروني عربي كامل مبني بـ Next.js وSupabase وجاهز للنشر على Vercel.",
  openGraph: {
    title: "ArabCart",
    description: "متجر إلكتروني عربي كامل",
    locale: "ar_EG",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl" className={cairo.variable}>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
