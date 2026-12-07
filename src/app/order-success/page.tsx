"use client";
import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { loadOrders, fmt, SITE, orderWhatsAppText, waLink, type Order } from "@/lib/site";

function SuccessInner() {
  const params = useSearchParams();
  const id = params.get("id") || "";
  const [order, setOrder] = useState<Order | null>(null);

  useEffect(() => {
    if (id) setOrder(loadOrders().find((o) => o.id === id) || null);
  }, [id]);

  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 py-14 sm:py-20">
      <div className="text-center">
        <p className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-4xl">✓</p>
        <h1 className="mt-5 font-display text-4xl sm:text-5xl font-black">অর্ডার সংরক্ষিত হয়েছে!</h1>
        <p className="mt-3 font-bangla text-lg text-ink-muted">
          আপনার অর্ডার আইডি: <span className="font-bold text-ink">{id || "—"}</span>
        </p>
      </div>

      <div className="mt-8 rounded-2xl border-2 border-amber-400 bg-amber-50 p-6">
        <h2 className="font-bold text-amber-800">গুরুত্বপূর্ণ — পড়ুন</h2>
        <p className="mt-2 font-bangla leading-relaxed text-amber-900">
          আপনার অর্ডারটি এখন শুধু আপনার ফোনে সংরক্ষিত হয়েছে। দোকানে পৌঁছাবে তখনই, যখন WhatsApp-এ খোলা মেসেজটি
          <span className="font-bold"> পাঠাবেন (Send চাপবেন)</span>। মেসেজ না পাঠালে দোকান অর্ডারটি দেখতে পাবে না।
        </p>
        {order && (
          <a href={waLink(orderWhatsAppText(order))} target="_blank" rel="noopener noreferrer"
            className="mt-4 inline-block rounded-full bg-[#25D366] px-7 py-3 font-bold text-white hover:opacity-90 transition-opacity">
            WhatsApp-এ আবার মেসেজ খুলুন
          </a>
        )}
      </div>

      {order ? (
        <div className="mt-6 rounded-2xl border border-ink/10 bg-white p-6">
          <h2 className="font-display text-xl font-bold">অর্ডারের বিবরণ</h2>
          <ul className="mt-4 space-y-4">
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
            {order.customer.name} · {order.customer.phone}<br />
            {order.customer.address}, {order.customer.district}
          </p>
        </div>
      ) : (
        <p className="mt-6 text-center text-sm text-ink-muted">
          এই ব্রাউজারে অর্ডারের বিবরণ পাওয়া যায়নি (অন্য ব্রাউজার/ফোন হলে দেখাবে না)। অর্ডার আইডি দিয়ে <Link href="/track" className="font-bold text-flame-600">ট্র্যাক পাতায়</Link> খুঁজুন।
        </p>
      )}

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/track" className="rounded-full bg-ink px-7 py-3.5 font-bold text-white hover:bg-flame-600 transition-colors">অর্ডার ট্র্যাক করুন</Link>
        <Link href="/collection" className="rounded-full border-2 border-ink px-7 py-3.5 font-bold hover:bg-ink hover:text-white transition-colors">আরও কেনাকাটা</Link>
      </div>
    </div>
  );
}

export default function OrderSuccessPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-3xl px-4 py-20 text-center font-bangla">লোড হচ্ছে…</div>}>
      <SuccessInner />
    </Suspense>
  );
}
