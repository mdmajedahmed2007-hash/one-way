"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Product, SIZES, fmt, bn, SITE } from "@/lib/site";
import { useCart } from "@/components/CartProvider";
import ProductCard from "@/components/ProductCard";

export default function ProductDetail({ product, related }: { product: Product; related: Product[] }) {
  const { add } = useCart();
  const [size, setSize] = useState("40");
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const addToCart = () => {
    add(product.slug, size, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14">
      <nav className="fade-in text-sm text-ink-muted" aria-label="ব্রেডক্রাম্ব">
        <Link href="/" className="transition-colors hover:text-flame-600">হোম</Link> <span className="mx-1">/</span>
        <Link href="/collection" className="transition-colors hover:text-flame-600">কালেকশন</Link> <span className="mx-1">/</span>
        <span className="font-semibold text-ink">{product.name}</span>
      </nav>

      <div className="mt-8 grid gap-12 lg:grid-cols-2">
        <div className="rise rise-1 mx-auto w-full max-w-[440px]">
          <div className="zoom-wrap overflow-hidden rounded-[28px] border border-ink/10 bg-white shadow-xl shadow-ink/10">
            <Image src={product.image} alt={`${product.name} — প্রিমিয়াম পাঞ্জাবি`} width={product.featured ? 1641 : 206} height={product.featured ? 2048 : 206} className="h-auto w-full" priority sizes="(max-width: 1024px) 90vw, 440px" />
          </div>
          <p className="mt-4 text-center text-xs font-semibold tracking-wide text-ink-muted">এলিগ্যান্ট কালেকশন · প্রিমিয়াম পাঞ্জাবি</p>
        </div>

        <div className="rise rise-2">
          <p className="text-xs font-bold tracking-[0.3em] text-flame-600">প্রিমিয়াম পাঞ্জাবি · এলিগ্যান্ট কালেকশন</p>
          <h1 className="mt-3 font-display text-4xl font-black leading-tight sm:text-5xl">{product.name}</h1>
          <p className="mt-3 text-lg text-ink-muted">রঙ: {product.colour} · নতুন কালেকশন</p>
          <div className="mt-6 flex flex-wrap items-baseline gap-3">
            <span className="font-display text-4xl font-black sm:text-5xl">{fmt(product.price)}</span>
            <span className="rounded-full bg-gold/20 px-3 py-1 text-xs font-bold text-flame-700">{SITE.demoNote}</span>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-ink-muted">
            আসল মূল্য দোকান থেকে কনফার্ম করতে হবে — এই মূল্য শুধু ডেমোর জন্য।
          </p>

          <div className="mt-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-bold">সাইজ বেছে নিন</p>
              <span className="text-xs text-ink-muted">ডেমো সাইজ (শুধু ৪০ নম্বর লেবেলে দেখা গেছে)</span>
            </div>
            <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="সাইজ">
              {SIZES.map((s) => (
                <button key={s} onClick={() => setSize(s)} aria-pressed={size === s}
                  className={`chip h-12 min-w-12 rounded-xl border-2 px-4 font-bold ${size === s ? "border-flame-600 bg-flame-600 text-white shadow-lg shadow-flame-600/30" : "border-ink/15 bg-white hover:border-ink"}`}>
                  {bn(s)}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <p className="font-bold">পরিমাণ</p>
            <div className="flex items-center rounded-full border border-ink/15 bg-white">
              <button onClick={() => setQty(Math.max(1, qty - 1))} className="chip px-4 py-2.5 text-xl font-bold" aria-label="পরিমাণ কমান">−</button>
              <span className="w-8 text-center font-bold">{bn(qty)}</span>
              <button onClick={() => setQty(Math.min(20, qty + 1))} className="chip px-4 py-2.5 text-xl font-bold" aria-label="পরিমাণ বাড়ান">+</button>
            </div>
            <p className="font-bold">মোট: {fmt(product.price * qty)}</p>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button onClick={addToCart} className={`btn-lift flex-1 rounded-full py-4 text-base font-bold text-white transition-colors ${added ? "bg-green-600" : "bg-ink hover:bg-flame-600"}`}>
              {added ? "✓ কার্টে যোগ হয়েছে" : "কার্টে যোগ করুন"}
            </button>
            <Link href="/cart" className="btn-lift flex-1 rounded-full border-2 border-ink py-4 text-center text-base font-bold transition-colors hover:bg-ink hover:text-white">কার্ট দেখুন</Link>
          </div>

          <div className="mt-8 grid grid-cols-3 gap-3 text-center">
            {[
              { t: "প্রিমিয়াম ফ্যাব্রিক", d: "উচ্চ মানের ফ্যাব্রিক" },
              { t: "পাইকারি", d: "পাইকারি উপলব্ধ" },
              { t: "ফুলবাড়িয়া", d: "শপ #৪০, ঢাকা" },
            ].map((x) => (
              <div key={x.t} className="rounded-2xl border border-ink/10 bg-white px-2 py-4">
                <p className="text-xs font-bold sm:text-sm">{x.t}</p>
                <p className="mt-1 text-[11px] text-ink-muted sm:text-xs">{x.d}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-3xl border border-ink/10 bg-ivory-deep p-6">
            <h2 className="font-display text-xl font-bold">অর্ডার করবেন যেভাবে?</h2>
            <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-ink-muted">
              <li>সাইজ ও পরিমাণ বেছে কার্টে যোগ করুন।</li>
              <li>চেকআউটে নাম, ফোন ও ঠিকানা দিন।</li>
              <li>অর্ডার শেষে অর্ডার আইডি সংরক্ষণ করুন — ট্র্যাক পাতায় অর্ডারের বিবরণ দেখতে পাবেন।</li>
            </ol>
            <p className="mt-4 text-sm font-semibold leading-relaxed text-flame-700">ডেলিভারি চার্জ ও ক্যাশ অন ডেলিভারি — দোকানে কল করে কনফার্ম করুন: {SITE.phoneDisplay}</p>
          </div>
        </div>
      </div>

      {/* Sticky mobile add-to-cart bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-3 border-t border-ink/10 bg-white/95 px-4 py-3 backdrop-blur lg:hidden">
        <div>
          <p className="font-extrabold leading-none">{fmt(product.price)}</p>
          <p className="mt-1 text-[11px] text-ink-muted">{product.name} · সাইজ {bn(size)}</p>
        </div>
        <button onClick={addToCart} className={`btn-lift rounded-full px-6 py-3 text-sm font-bold text-white ${added ? "bg-green-600" : "bg-flame-600"}`}>
          {added ? "✓ যোগ হয়েছে" : "কার্টে যোগ করুন"}
        </button>
      </div>

      <section className="mt-16 pb-16 lg:pb-0">
        <h2 className="reveal font-display text-3xl font-black">আরও পছন্দ হতে পারে</h2>
        <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {related.map((p, i) => <ProductCard key={p.slug} product={p} index={i} />)}
        </div>
      </section>
    </div>
  );
}
