"use client";
import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { loadOrders, fmt, num, SITE, type Order } from "@/lib/site";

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
        <h1 className="fade-in mt-6 font-display text-4xl font-black sm:text-5xl">Your order has been saved!</h1>
        <p className="fade-in mt-4 text-lg text-ink-muted">
          Your order ID: <span className="font-bold text-ink">{id || "—"}</span>
        </p>
      </div>

      <div className="mt-10 overflow-visible rounded-[20px] border-2 border-amber-400 bg-amber-50 p-6 sm:p-7">
        <h2 className="font-bold text-amber-800">Important — please read</h2>
        <p className="mt-3 leading-relaxed text-amber-900">
          Your order is now saved only in this browser. It has not reached the shop — this is a demo site.
          To place a real order, call the shop: <a href={SITE.phoneHref} className="font-bold underline">{SITE.phoneDisplay}</a>,
          or visit the showroom: {SITE.address}.
        </p>
        <a href={SITE.phoneHref} className="btn-lift btn-shine mt-5 inline-block rounded-full bg-ink px-7 py-3.5 font-bold text-white transition-colors hover:bg-flame-600">
          Call the Shop
        </a>
      </div>

      {order ? (
        <div className="mt-8 rounded-[20px] border border-ink/10 bg-white p-6 sm:p-7">
          <h2 className="font-display text-xl font-bold">Order Details</h2>
          <ul className="mt-5 space-y-4">
            {order.items.map((it, i) => (
              <li key={i} className="flex items-center gap-4">
                <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-ivory-deep">
                  <Image src={it.image} alt={it.name} fill className="object-cover" sizes="64px" />
                </span>
                <span className="flex-1 text-sm leading-relaxed">{it.name} · {it.colour} · Size {num(it.size)} × {num(it.qty)}</span>
                <span className="shrink-0 text-sm font-bold">{fmt(it.price * it.qty)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-5 flex justify-between border-t border-ink/10 pt-5 text-lg">
            <span className="font-bold">Total ({SITE.demoNote})</span>
            <span className="font-extrabold">{fmt(order.total)}</span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-ink-muted">
            {order.customer.name} · {order.customer.phone}<br />
            {order.customer.address}, {order.customer.district}
          </p>
        </div>
      ) : (
        <p className="mt-8 rounded-[20px] border border-ink/10 bg-white p-6 text-center text-sm leading-relaxed text-ink-muted">
          Order details were not found in this browser (an order from another browser/phone will not show here). Search with your order ID on the <Link href="/track" className="font-bold text-flame-600">Track page</Link>.
        </p>
      )}

      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <Link href="/track" className="btn-lift btn-shine rounded-full bg-ink px-8 py-4 font-bold text-white transition-colors hover:bg-flame-600">Track Your Order</Link>
        <Link href="/collection" className="btn-lift rounded-full border-2 border-ink px-8 py-4 font-bold transition-colors hover:bg-ink hover:text-white">Shop More</Link>
      </div>
    </div>
  );
}

export default function OrderSuccessPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-3xl px-4 py-20 text-center">Loading…</div>}>
      <SuccessInner />
    </Suspense>
  );
}
