"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { loadOrders, fmt, SITE, type Order } from "@/lib/site";

export default function TrackPage() {
  const [input, setInput] = useState("");
  const [order, setOrder] = useState<Order | null>(null);
  const [searched, setSearched] = useState(false);

  const search = (e: React.FormEvent) => {
    e.preventDefault();
    const id = input.trim().toUpperCase();
    setOrder(loadOrders().find((o) => o.id.toUpperCase() === id) || null);
    setSearched(true);
  };

  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 py-10 sm:py-16">
      <p className="text-xs font-bold tracking-[0.3em] text-flame-600">ORDER TRACKING</p>
      <h1 className="mt-2 font-display text-4xl sm:text-5xl font-black">অর্ডার ট্র্যাক করুন</h1>
      <p className="mt-3 font-bangla text-ink-muted leading-relaxed">
        চেকআউটের পর পাওয়া অর্ডার আইডি দিন (যেমন: OW-2026-1234)। এই ডেমোতে অর্ডার শুধু আপনার এই ব্রাউজারেই সংরক্ষিত থাকে।
      </p>

      <form onSubmit={search} className="mt-8 flex flex-col sm:flex-row gap-3">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="OW-2026-XXXX"
          className="flex-1 rounded-full border border-ink/15 bg-white px-5 py-3.5 font-bold tracking-wider"
          aria-label="Order ID"
        />
        <button type="submit" className="rounded-full bg-flame-600 px-8 py-3.5 font-bold text-white hover:bg-flame-500 transition-colors">খুঁজুন</button>
      </form>

      {searched && !order && (
        <div className="mt-6 rounded-2xl border border-ink/10 bg-white p-6 text-center">
          <p className="font-display text-xl font-bold">অর্ডার পাওয়া যায়নি</p>
          <p className="mt-2 font-bangla text-ink-muted">
            আইডিটি ঠিক আছে কি না দেখুন। অন্য ব্রাউজার বা ফোনে করা অর্ডার এখানে দেখাবে না। দোকানে সরাসরি জানতে WhatsApp করুন: {SITE.phoneDisplay}
          </p>
          <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block rounded-full bg-ink px-6 py-3 text-sm font-bold text-white">WhatsApp-এ জিজ্ঞেস করুন</a>
        </div>
      )}

      {order && (
        <div className="mt-6 rounded-2xl border border-ink/10 bg-white p-6">
          <div className="flex flex-wrap justify-between gap-2">
            <h2 className="font-display text-2xl font-bold">অর্ডার {order.id}</h2>
            <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-800">WhatsApp কনফার্মেশন অপেক্ষমাণ</span>
          </div>
          <p className="mt-1 text-sm text-ink-muted">তারিখ: {new Date(order.date).toLocaleString("bn-BD", { dateStyle: "medium", timeStyle: "short" })}</p>
          <ul className="mt-5 space-y-4">
            {order.items.map((it, i) => (
              <li key={i} className="flex items-center gap-4">
                <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-ivory-deep">
                  <Image src={it.image} alt={it.name} fill className="object-cover" sizes="64px" />
                </span>
                <span className="flex-1 text-sm">{it.name} · {it.colour} · সাইজ {it.size} × {it.qty}</span>
                <span className="font-bold text-sm">{fmt(it.price * it.qty)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4 border-t border-ink/10 pt-4 flex justify-between text-lg">
            <span className="font-bold">মোট ({SITE.demoNote})</span>
            <span className="font-extrabold">{fmt(order.total)}</span>
          </div>
          <p className="mt-3 text-sm text-ink-muted">
            {order.customer.name} · {order.customer.phone} · {order.customer.address}, {order.customer.district}
          </p>
          <p className="mt-4 rounded-xl bg-ivory-deep px-4 py-3 text-sm font-semibold">
            অর্ডারের অবস্থা জানতে WhatsApp-এ অর্ডার আইডিসহ মেসেজ করুন: {SITE.phoneDisplay}
          </p>
          <Link href="/collection" className="mt-5 inline-block rounded-full bg-ink px-6 py-3 text-sm font-bold text-white">আরও কেনাকাটা করুন</Link>
        </div>
      )}
    </div>
  );
}
