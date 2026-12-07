"use client";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { useCart } from "./CartProvider";
import { SITE } from "@/lib/site";

const LINKS = [
  { href: "/", label: "হোম" },
  { href: "/collection", label: "কালেকশন" },
  { href: "/wholesale", label: "পাইকারি" },
  { href: "/about", label: "আমাদের সম্পর্কে" },
  { href: "/contact", label: "যোগাযোগ" },
];

export default function Navbar() {
  const { count } = useCart();
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50">
      <div className="bg-flame-600 text-white text-center text-xs sm:text-sm font-semibold tracking-wide px-3 py-2">
        ঈদ ২০২৬ কালেকশন এখন লাইভ — প্রিমিয়াম পাঞ্জাবি · Elegant Collection
      </div>
      <nav className="bg-ink text-white shadow-lg">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 flex items-center justify-between h-16 sm:h-[72px]">
          <Link href="/" className="flex items-center gap-3 shrink-0" aria-label="One Way — home">
            <span className="relative block h-11 w-11 sm:h-12 sm:w-12 overflow-hidden rounded-full ring-2 ring-flame-500/70 bg-black">
              <Image src="/logo.jpg" alt="One Way logo" fill className="object-cover" sizes="48px" />
            </span>
            <span className="leading-none">
              <span className="block font-display text-2xl sm:text-[28px] font-black tracking-tight">ONE WAY</span>
              <span className="block text-[10px] sm:text-[11px] tracking-[0.28em] text-flame-400 font-bold mt-1">PREMIUM PANJABI</span>
            </span>
          </Link>
          <div className="hidden lg:flex items-center gap-8 text-[15px] font-semibold">
            {LINKS.map((l) => (
              <Link key={l.href} href={l.href} className="hover:text-flame-400 transition-colors">{l.label}</Link>
            ))}
          </div>
          <div className="flex items-center gap-2 sm:gap-3">
            <Link href="/track" className="hidden md:inline-flex text-sm font-semibold hover:text-flame-400 transition-colors">অর্ডার ট্র্যাক</Link>
            <Link href="/cart" className="relative inline-flex items-center gap-2 rounded-full bg-flame-600 hover:bg-flame-500 transition-colors px-3.5 sm:px-5 py-2.5 text-sm font-bold" aria-label="Cart">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>
              <span className="hidden sm:inline">কার্ট</span>
              {count > 0 && (
                <span className="absolute -top-2 -right-2 flex h-6 min-w-6 items-center justify-center rounded-full bg-gold px-1.5 text-xs font-extrabold text-ink">{count}</span>
              )}
            </Link>
            <button onClick={() => setOpen(!open)} className="lg:hidden rounded-lg border border-white/20 p-2.5" aria-label="Menu">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
            </button>
          </div>
        </div>
        {open && (
          <div className="lg:hidden border-t border-white/10 px-4 py-3 flex flex-col gap-1 bg-ink">
            {LINKS.map((l) => (
              <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="py-2.5 font-semibold hover:text-flame-400">{l.label}</Link>
            ))}
            <Link href="/track" onClick={() => setOpen(false)} className="py-2.5 font-semibold hover:text-flame-400">অর্ডার ট্র্যাক</Link>
            <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="py-2.5 font-semibold text-flame-400">WhatsApp: {SITE.phoneDisplay}</a>
          </div>
        )}
      </nav>
    </header>
  );
}
