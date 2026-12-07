import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CartProvider } from "@/components/CartProvider";
import { SITE } from "@/lib/site";

const display = Fraunces({ subsets: ["latin"], variable: "--font-display", weight: ["600", "700", "900"], display: "swap" });
const sans = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-sans", weight: ["400", "600", "700", "800"], display: "swap" });

export const metadata: Metadata = {
  title: { default: "One Way — Premium Panjabi | New Collection, Fulbaria Dhaka", template: "%s | One Way — Premium Panjabi" },
  description: "One Way — men's premium panjabi, Elegant Collection. Wholesale + retail, high-quality fabric. Shop #40, Fulbaria, Dhaka. New collection now live.",
  openGraph: {
    title: "One Way — Premium Panjabi | New Collection",
    description: "Desi heritage meets modern fashion. Trendy | Simple & Classy. Wholesale + retail — Fulbaria, Dhaka.",
    type: "website",
  },
  icons: { icon: "/logo.jpg" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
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
