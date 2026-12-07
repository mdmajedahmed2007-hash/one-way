"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { loadOrders, fmt, bn, SITE, type Order } from "@/lib/site";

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
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-16">
      <p className="fade-in text-xs font-bold tracking-[0.3em] text-flame-600">অর্ডার ট্র্যাকিং</p>
      <h1 className="fade-in mt-3 font-display text-4xl font-black sm:text-5xl">অর্ডার ট্র্যাক করুন</h1>
      <p className="fade-in mt-4 leading-relaxed text-ink-muted">
        চেকআউটের পর পাওয়া অর্ডার আইডি দিন (যেমন: OW-2026-1234)। এই ডেমোতে অর্ডার শুধু আপনার এই ব্রাউজারেই সংরক্ষিত থাকে।
      </p>

      <form onSubmit={search} className="mt-10 flex flex-col gap-3 sm:flex-row">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="OW-2026-XXXX"
          className="flex-1 rounded-full border border-ink/15 bg-white px-5 py-3.5 font-bold tracking-wider transition-shadow"
          aria-label="অর্ডার আইডি"
        />
        <button type="submit" className="btn-lift rounded-full bg-flame-600 px-8 py-3.5 font-bold text-white transition-colors hover:bg-flame-500">খুঁজুন</button>
      </form>

      {searched && !order && (
        <div className="fade-in mt-8 rounded-[20px] border border-ink/10 bg-white p-6 text-center sm:p-8">
          <p className="font-display text-xl font-bold">অর্ডার পাওয়া যায়নি</p>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-ink-muted">
            আইডিটি ঠিক আছে কি না দেখুন। অন্য ব্রাউজার বা ফোনে করা অর্ডার এখানে দেখাবে না। দোকানে সরাসরি জানতে কল করুন: {SITE.phoneDisplay}
          </p>
          <a href={SITE.phoneHref} className="btn-lift mt-5 inline-block rounded-full bg-ink px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-flame-600">দোকানে কল করুন</a>
        </div>
      )}

      {order && (
        <div className="fade-in mt-8 overflow-visible rounded-[20px] border border-ink/10 bg-white p-6 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-2xl font-bold">অর্ডার {order.id}</h2>
            <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-800">ডেমো অর্ডার — দোকানে পৌঁছায়নি</span>
          </div>
          <p className="mt-2 text-sm text-ink-muted">তারিখ: {new Date(order.date).toLocaleString("bn-BD", { dateStyle: "medium", timeStyle: "short" })}</p>
          <ul className="mt-6 space-y-4">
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
            {order.customer.name} · {order.customer.phone} · {order.customer.address}, {order.customer.district}
          </p>
          <p className="mt-5 rounded-xl bg-ivory-deep px-4 py-3 text-sm font-semibold leading-relaxed">
            অর্ডারের অবস্থা জানতে দোকানে কল করুন: <a href={SITE.phoneHref} className="font-bold text-flame-600">{SITE.phoneDisplay}</a>
          </p>
          <Link href="/collection" className="btn-lift mt-6 inline-block rounded-full bg-ink px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-flame-600">আরও কেনাকাটা করুন</Link>
        </div>
      )}
    </div>
  );
}
