"use client";
import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/components/CartProvider";
import { getProduct, fmt, bn, SITE } from "@/lib/site";

export default function CartPage() {
  const { items, setQty, remove } = useCart();
  const lines = items.map((it) => ({ ...it, product: getProduct(it.slug)! })).filter((l) => l.product);
  const total = lines.reduce((s, l) => s + l.product.price * l.qty, 0);

  if (lines.length === 0) {
    return (
      <div className="fade-in mx-auto max-w-3xl px-4 py-24 text-center sm:px-6">
        <p className="text-6xl">🛍️</p>
        <h1 className="mt-5 font-display text-4xl font-black">আপনার কার্ট খালি</h1>
        <p className="mt-3 text-ink-muted">এখনো কোনো পাঞ্জাবি যোগ করা হয়নি। কালেকশন থেকে পছন্দ করুন।</p>
        <Link href="/collection" className="btn-lift mt-8 inline-block rounded-full bg-flame-600 px-8 py-4 font-bold text-white transition-colors hover:bg-flame-500">কালেকশন দেখুন</Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
      <h1 className="fade-in font-display text-4xl font-black sm:text-5xl">আপনার কার্ট</h1>
      <p className="fade-in mt-3 text-sm text-ink-muted">সব মূল্য {SITE.demoNote} — আসল মূল্য দোকান থেকে কনফার্ম করতে হবে।</p>

      <div className="mt-10 space-y-4">
        {lines.map((l, i) => (
          <article key={`${l.slug}-${l.size}`} className="stagger flex gap-4 rounded-[20px] border border-ink/10 bg-white p-4 sm:p-5" style={{ animationDelay: `${Math.min(i, 5) * 70}ms` }}>
            <Link href={`/product/${l.slug}`} className="zoom-wrap relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-ivory-deep sm:h-28 sm:w-28">
              <Image src={l.product.image} alt={l.product.name} fill className="object-cover" sizes="112px" />
            </Link>
            <div className="min-w-0 flex-1">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <Link href={`/product/${l.slug}`}><h2 className="font-display text-xl font-bold transition-colors hover:text-flame-600">{l.product.name}</h2></Link>
                  <p className="mt-0.5 text-sm text-ink-muted">{l.product.colour} · সাইজ {bn(l.size)}</p>
                </div>
                <button onClick={() => remove(l.slug, l.size)} className="chip shrink-0 text-sm font-bold text-red-600 hover:text-red-700" aria-label="সরান">সরান ✕</button>
              </div>
              <div className="mt-4 flex items-center justify-between gap-3">
                <div className="flex items-center rounded-full border border-ink/15">
                  <button onClick={() => setQty(l.slug, l.size, l.qty - 1)} className="chip px-3.5 py-2 text-lg font-bold" aria-label="পরিমাণ কমান">−</button>
                  <span className="w-7 text-center font-bold">{bn(l.qty)}</span>
                  <button onClick={() => setQty(l.slug, l.size, l.qty + 1)} className="chip px-3.5 py-2 text-lg font-bold" aria-label="পরিমাণ বাড়ান">+</button>
                </div>
                <p className="font-extrabold">{fmt(l.product.price * l.qty)}</p>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-10 rounded-[20px] border border-ink/10 bg-white p-6 sm:p-7">
        <div className="flex justify-between text-lg"><span className="font-semibold">সাবটোটাল</span><span className="font-extrabold">{fmt(total)}</span></div>
        <p className="mt-2 text-sm leading-relaxed text-ink-muted">ডেলিভারি চার্জ এখনো যোগ হয়নি — দোকানে কল করে কনফার্ম করুন।</p>
        <Link href="/checkout" className="btn-lift mt-6 block rounded-full bg-flame-600 py-4 text-center text-base font-bold text-white transition-colors hover:bg-flame-500">চেকআউট করুন →</Link>
        <Link href="/collection" className="mt-4 block text-center text-sm font-bold text-ink-muted transition-colors hover:text-flame-600">আরও কেনাকাটা করুন</Link>
      </div>
    </div>
  );
}
