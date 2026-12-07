"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Product, SIZES, fmt, SITE } from "@/lib/site";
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
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10 sm:py-14">
      <nav className="text-sm text-ink-muted" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-flame-600">হোম</Link> <span className="mx-1">/</span>
        <Link href="/collection" className="hover:text-flame-600">কালেকশন</Link> <span className="mx-1">/</span>
        <span className="font-semibold text-ink">{product.name}</span>
      </nav>

      <div className="mt-6 grid gap-10 lg:grid-cols-2">
        <div className="mx-auto w-full max-w-[440px]">
          <div className="overflow-hidden rounded-3xl border border-ink/10 bg-white">
            <Image src={product.image} alt={`${product.name} — Premium Panjabi`} width={product.featured ? 1641 : 206} height={product.featured ? 2048 : 206} className="w-full h-auto" priority sizes="(max-width: 1024px) 90vw, 440px" />
          </div>
          <p className="mt-3 text-center text-xs text-ink-muted">Elegant Collection · Premium Panjabi</p>
        </div>

        <div>
          <p className="text-xs font-bold tracking-[0.3em] text-flame-600">PREMIUM PANJABI · ELEGANT COLLECTION</p>
          <h1 className="mt-2 font-display text-4xl sm:text-5xl font-black">{product.name}</h1>
          <p className="mt-2 font-bangla text-lg text-ink-muted">রঙ: {product.colour} · ঈদ ২০২৬ কালেকশন</p>
          <div className="mt-5 flex items-baseline gap-3">
            <span className="font-display text-4xl font-black">{fmt(product.price)}</span>
            <span className="rounded-full bg-gold/20 px-3 py-1 text-xs font-bold text-flame-700">{SITE.demoNote}</span>
          </div>
          <p className="mt-2 text-sm text-ink-muted">
            আসল মূল্য দোকান থেকে কনফার্ম করতে হবে — এই মূল্য শুধু ডেমোর জন্য।
          </p>

          <div className="mt-7">
            <div className="flex items-center justify-between">
              <p className="font-bold">সাইজ বেছে নিন</p>
              <span className="text-xs text-ink-muted">ডেমো সাইজ (শুধু ৪০ নম্বর লেবেলে দেখা গেছে)</span>
            </div>
            <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Size">
              {SIZES.map((s) => (
                <button key={s} onClick={() => setSize(s)} aria-pressed={size === s}
                  className={`h-12 min-w-12 rounded-xl border-2 px-4 font-bold transition-colors ${size === s ? "border-flame-600 bg-flame-600 text-white" : "border-ink/15 bg-white hover:border-ink"}`}>
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 flex items-center gap-4">
            <p className="font-bold">পরিমাণ</p>
            <div className="flex items-center rounded-full border border-ink/15 bg-white">
              <button onClick={() => setQty(Math.max(1, qty - 1))} className="px-4 py-2.5 text-xl font-bold" aria-label="Decrease quantity">−</button>
              <span className="w-8 text-center font-bold">{qty}</span>
              <button onClick={() => setQty(Math.min(20, qty + 1))} className="px-4 py-2.5 text-xl font-bold" aria-label="Increase quantity">+</button>
            </div>
            <p className="font-bold">মোট: {fmt(product.price * qty)}</p>
          </div>

          <div className="mt-7 flex flex-col sm:flex-row gap-3">
            <button onClick={addToCart} className={`flex-1 rounded-full py-4 text-base font-bold text-white transition-colors ${added ? "bg-green-600" : "bg-ink hover:bg-flame-600"}`}>
              {added ? "✓ কার্টে যোগ হয়েছে" : "কার্টে যোগ করুন"}
            </button>
            <Link href="/cart" className="flex-1 rounded-full border-2 border-ink py-4 text-center text-base font-bold hover:bg-ink hover:text-white transition-colors">কার্ট দেখুন</Link>
          </div>

          <div className="mt-7 grid grid-cols-3 gap-3 text-center">
            {[
              { t: "Premium Fabrics", d: "উচ্চ মানের ফ্যাব্রিক" },
              { t: "Wholesale", d: "পাইকারি উপলব্ধ" },
              { t: "Fulbaria", d: "Shop #40, Dhaka" },
            ].map((x) => (
              <div key={x.t} className="rounded-xl border border-ink/10 bg-white px-2 py-3">
                <p className="text-xs sm:text-sm font-bold">{x.t}</p>
                <p className="font-bangla text-[11px] sm:text-xs text-ink-muted mt-0.5">{x.d}</p>
              </div>
            ))}
          </div>

          <div className="mt-7 rounded-2xl bg-ivory-deep border border-ink/10 p-5">
            <h2 className="font-bold">অর্ডার কিভাবে করবেন?</h2>
            <ol className="mt-2 list-decimal list-inside space-y-1 text-sm text-ink-muted leading-relaxed">
              <li>সাইজ ও পরিমাণ বেছে কার্টে যোগ করুন।</li>
              <li>চেকআউটে নাম, ফোন ও ঠিকানা দিন।</li>
              <li>অর্ডারটি WhatsApp-এ যাবে — মেসেজ পাঠালেই অর্ডার দোকানে পৌঁছাবে।</li>
            </ol>
            <p className="mt-3 text-sm font-semibold text-flame-700">ডেলিভারি চার্জ ও ক্যাশ অন ডেলিভারি — দোকানের সাথে WhatsApp-এ কনফার্ম করুন।</p>
          </div>
        </div>
      </div>

      {/* Sticky mobile add-to-cart bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-ink/10 bg-white/95 backdrop-blur px-4 py-3 flex items-center justify-between gap-3 lg:hidden">
        <div>
          <p className="font-extrabold leading-none">{fmt(product.price)}</p>
          <p className="text-[11px] text-ink-muted mt-0.5">{product.name} · সাইজ {size}</p>
        </div>
        <button onClick={addToCart} className={`rounded-full px-6 py-3 text-sm font-bold text-white ${added ? "bg-green-600" : "bg-flame-600"}`}>
          {added ? "✓ যোগ হয়েছে" : "কার্টে যোগ করুন"}
        </button>
      </div>

      <section className="mt-16 pb-16 lg:pb-0">
        <h2 className="font-display text-3xl font-black">আরও পছন্দ হতে পারে</h2>
        <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {related.map((p, i) => <ProductCard key={p.slug} product={p} index={i} />)}
        </div>
      </section>
    </div>
  );
}
