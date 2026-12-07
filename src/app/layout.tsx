import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans, Noto_Sans_Bengali } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CartProvider } from "@/components/CartProvider";
import { SITE } from "@/lib/site";

const display = Fraunces({ subsets: ["latin"], variable: "--font-display", weight: ["600", "700", "900"], display: "swap" });
const sans = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-sans", weight: ["400", "600", "700", "800"], display: "swap" });
const bangla = Noto_Sans_Bengali({ subsets: ["bengali"], variable: "--font-bangla", weight: ["400", "500", "600", "700", "800"], display: "swap" });

export const metadata: Metadata = {
  title: { default: "One Way — প্রিমিয়াম পাঞ্জাবি | নতুন কালেকশন, ফুলবাড়িয়া ঢাকা", template: "%s | One Way — প্রিমিয়াম পাঞ্জাবি" },
  description: "One Way — পুরুষদের প্রিমিয়াম পাঞ্জাবি, এলিগ্যান্ট কালেকশন। পাইকারি + খুচরা, উচ্চ মানের ফ্যাব্রিক। শপ #৪০, ফুলবাড়িয়া, ঢাকা। নতুন কালেকশন এখন লাইভ।",
  openGraph: {
    title: "One Way — প্রিমিয়াম পাঞ্জাবি | নতুন কালেকশন",
    description: "দেশি ঐতিহ্যের সাথে আধুনিক ফ্যাশন। ট্রেন্ডি | সিম্পল ও ক্লাসি। পাইকারি + খুচরা — ফুলবাড়িয়া, ঢাকা।",
    type: "website",
  },
  icons: { icon: "/logo.jpg" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="bn" className={`${display.variable} ${sans.variable} ${bangla.variable}`}>
      <body>
        <CartProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
