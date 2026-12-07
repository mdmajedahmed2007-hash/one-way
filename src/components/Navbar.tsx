"use client";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { useCart } from "./CartProvider";
import CartDrawer from "./CartDrawer";
import { SITE, bn } from "@/lib/site";

const LINKS = [
  { href: "/", label: "হোম" },
  { href: "/collection", label: "কালেকশন" },
  { href: "/wholesale", label: "পাইকারি" },
  { href: "/about", label: "আমাদের সম্পর্কে" },
  { href: "/contact", label: "যোগাযোগ" },
];

export default function Navbar() {
  const { count, openDrawer } = useCart();
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 w-full">
      <div className="w-full bg-flame-600 px-3 py-2 text-center text-xs font-semibold tracking-wide text-white sm:text-sm">
        নতুন কালেকশন এখন লাইভ — প্রিমিয়াম পাঞ্জাবি · এলিগ্যান্ট কালেকশন
      </div>
      <nav className="w-full border-b border-white/10 bg-ink text-white shadow-xl shadow-ink/20">
        <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-2 px-3 sm:h-[72px] sm:gap-3 sm:px-6">
          <Link href="/" className="flex min-w-0 shrink-0 items-center gap-2 sm:gap-3" aria-label="One Way — হোম">
            <span className="relative block h-10 w-10 shrink-0 overflow-hidden rounded-full bg-black ring-2 ring-flame-500/70 sm:h-12 sm:w-12">
              <Image src="/logo.jpg" alt="One Way লোগো" fill className="object-cover" sizes="48px" />
            </span>
            <span className="min-w-0 leading-none">
              <span className="block truncate font-display text-xl font-black tracking-tight sm:text-[28px]">ONE WAY</span>
              <span className="mt-1 block text-[9px] font-bold tracking-[0.22em] text-flame-400 sm:text-[11px] sm:tracking-[0.28em]">প্রিমিয়াম পাঞ্জাবি</span>
            </span>
          </Link>
          <div className="hidden items-center gap-8 text-[15px] font-semibold lg:flex">
            {LINKS.map((l) => (
              <Link key={l.href} href={l.href} className="whitespace-nowrap transition-colors hover:text-flame-400">{l.label}</Link>
            ))}
          </div>
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
            <Link href="/track" className="hidden whitespace-nowrap text-sm font-semibold transition-colors hover:text-flame-400 md:inline-flex">অর্ডার ট্র্যাক</Link>
            <button
              onClick={openDrawer}
              className="btn-lift relative inline-flex items-center gap-2 rounded-full bg-flame-600 px-3 py-2 text-sm font-bold transition-colors hover:bg-flame-500 sm:px-5 sm:py-2.5"
              aria-label="কার্ট খুলুন"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="8" cy="21" r="1" /><circle cx="19" cy="21" r="1" /><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" /></svg>
              <span className="hidden sm:inline">কার্ট</span>
              {count > 0 && (
                <span className="absolute -right-2 -top-2 flex h-6 min-w-6 items-center justify-center rounded-full bg-gold px-1.5 text-xs font-extrabold text-ink">{bn(count)}</span>
              )}
            </button>
            <button onClick={() => setOpen(!open)} className="rounded-lg border border-white/20 p-2 lg:hidden" aria-label="মেনু">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="4" x2="20" y1="6" y2="6" /><line x1="4" x2="20" y1="12" y2="12" /><line x1="4" x2="20" y1="18" y2="18" /></svg>
            </button>
          </div>
        </div>
        {open && (
          <div className="fade-in max-h-[80vh] overflow-y-auto border-t border-white/10 bg-ink px-4 py-3 lg:hidden">
            <div className="flex flex-col gap-1">
              {LINKS.map((l) => (
                <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="py-2.5 font-semibold hover:text-flame-400">{l.label}</Link>
              ))}
              <Link href="/track" onClick={() => setOpen(false)} className="py-2.5 font-semibold hover:text-flame-400">অর্ডার ট্র্যাক</Link>
              <a href={SITE.phoneHref} className="py-2.5 font-semibold text-flame-400">ফোন: {SITE.phoneDisplay}</a>
            </div>
          </div>
        )}
      </nav>
      <CartDrawer />
    </header>
  );
}
