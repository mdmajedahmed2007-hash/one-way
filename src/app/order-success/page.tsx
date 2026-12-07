"use client";
import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { loadOrders, fmt, bn, SITE, type Order } from "@/lib/site";

function SuccessInner() {
  const params = useSearchParams();
  const id = params.get("id") || "";
  const [order, setOrder] = useState<Order | null>(null);

  useEffect(() => {
    if (id) setOrder(loadOrders().find((o) => o.id === id) || null);
  }, [id]);

  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20">
      <div className="text-center">
        <p className="pop-in mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-4xl">✓</p>
        <h1 className="fade-in mt-6 font-display text-4xl font-black sm:text-5xl">অর্ডারটি সংরক্ষিত হয়েছে!</h1>
        <p className="fade-in mt-4 text-lg text-ink-muted">
          আপনার অর্ডার আইডি: <span className="font-bold text-ink">{id || "—"}</span>
        </p>
      </div>

      <div className="mt-10 overflow-visible rounded-[20px] border-2 border-amber-400 bg-amber-50 p-6 sm:p-7">
        <h2 className="font-bold text-amber-800">গুরুত্বপূর্ণ — পড়ুন</h2>
        <p className="mt-3 leading-relaxed text-amber-900">
          আপনার অর্ডারটি এখন শুধু আপনার এই ব্রাউজারে সংরক্ষিত হয়েছে। এটি দোকানে পৌঁছায়নি — এটি একটি ডেমো সাইট।
          আসল অর্ডার করতে দোকানে কল করুন: <a href={SITE.phoneHref} className="font-bold underline">{SITE.phoneDisplay}</a>,
          অথবা শোরুমে যান: {SITE.address}।
        </p>
        <a href={SITE.phoneHref} className="btn-lift mt-5 inline-block rounded-full bg-ink px-7 py-3.5 font-bold text-white transition-colors hover:bg-flame-600">
          দোকানে কল করুন
        </a>
      </div>

      {order ? (
        <div className="mt-8 rounded-[20px] border border-ink/10 bg-white p-6 sm:p-7">
          <h2 className="font-display text-xl font-bold">অর্ডারের বিবরণ</h2>
          <ul className="mt-5 space-y-4">
            {order.items.map((it, i) => (
              <li key={i} className="flex items-center gap-4">
                <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-ivory-deep">
                  <Image src={it.image} alt={it.name} fill className="object-cover" sizes="64px" />
                </span>
                <span className="flex-1 text-sm leading-relaxed">{it.name} · {it.colour} · সাইজ {bn(it.size)} × {bn(it.qty)}</span>
                <span className="shrink-0 text-sm font-bold">{fmt(it.price * it.qty)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-5 flex justify-between border-t border-ink/10 pt-5 text-lg">
            <span className="font-bold">মোট ({SITE.demoNote})</span>
            <span className="font-extrabold">{fmt(order.total)}</span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-ink-muted">
            {order.customer.name} · {order.customer.phone}<br />
            {order.customer.address}, {order.customer.district}
          </p>
        </div>
      ) : (
        <p className="mt-8 rounded-[20px] border border-ink/10 bg-white p-6 text-center text-sm leading-relaxed text-ink-muted">
          এই ব্রাউজারে অর্ডারের বিবরণ পাওয়া যায়নি (অন্য ব্রাউজার/ফোন হলে দেখাবে না)। অর্ডার আইডি দিয়ে <Link href="/track" className="font-bold text-flame-600">ট্র্যাক পাতায়</Link> খুঁজুন।
        </p>
      )}

      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <Link href="/track" className="btn-lift rounded-full bg-ink px-8 py-4 font-bold text-white transition-colors hover:bg-flame-600">অর্ডার ট্র্যাক করুন</Link>
        <Link href="/collection" className="btn-lift rounded-full border-2 border-ink px-8 py-4 font-bold transition-colors hover:bg-ink hover:text-white">আরও কেনাকাটা</Link>
      </div>
    </div>
  );
}

export default function OrderSuccessPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-3xl px-4 py-20 text-center">লোড হচ্ছে…</div>}>
      <SuccessInner />
    </Suspense>
  );
}
