import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import "./sections.css";
import "./pages.css";
import { CartProvider } from "@/components/CartProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const vazirmatn = localFont({
  src: "./fonts/Vazirmatn.woff2",
  weight: "100 900",
  variable: "--font-vazir",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "تایرستان | فروشگاه تخصصی لاستیک و رینگ",
    template: "%s | تایرستان",
  },
  description:
    "خرید آنلاین لاستیک سواری، شاسی‌بلند، وانت، باری و رینگ با ضمانت اصالت، تاریخ تولید معتبر و ارسال سریع به سراسر ایران.",
  keywords: ["خرید لاستیک", "لاستیک خودرو", "لاستیک ایرانی", "رینگ چرخ", "تایرستان"],
  openGraph: {
    title: "تایرستان | فروشگاه تخصصی لاستیک و رینگ",
    description: "لاستیک اصل با ضمانت اصالت و ارسال سریع.",
    locale: "fa_IR",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl" className={vazirmatn.variable}>
      <body>
        <CartProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
