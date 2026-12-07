"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/components/CartProvider";
import { getProduct, fmt, num, SITE, newOrderId, saveOrder, type Order } from "@/lib/site";

const DISTRICTS = ["Dhaka", "Chattogram", "Sylhet", "Khulna", "Rajshahi", "Barishal", "Rangpur", "Mymensingh", "Cumilla", "Narayanganj", "Gazipur", "Other"];

export default function CheckoutPage() {
  const { items, clear } = useCart();
  const router = useRouter();
  const [form, setForm] = useState({ name: "", phone: "", address: "", district: "Dhaka", note: "" });
  const [error, setError] = useState("");

  const lines = items.map((it) => ({ ...it, product: getProduct(it.slug)! })).filter((l) => l.product);
  const total = lines.reduce((s, l) => s + l.product.price * l.qty, 0);

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (lines.length === 0) { setError("Cart is empty — add a panjabi first."); return; }
    if (!form.name.trim() || !form.phone.trim() || !form.address.trim()) {
      setError("Name, phone number and address — all three are required.");
      return;
    }
    const order: Order = {
      id: newOrderId(),
      items: lines.map((l) => ({ slug: l.slug, name: l.product.name, colour: l.product.colour, size: l.size, qty: l.qty, price: l.product.price, image: l.product.image })),
      total,
      customer: { ...form },
      date: new Date().toISOString(),
    };
    saveOrder(order);
    clear();
    router.push(`/order-success?id=${order.id}`);
  };

  if (lines.length === 0) {
    return (
      <div className="fade-in mx-auto max-w-3xl px-4 py-24 text-center sm:px-6">
        <h1 className="font-display text-4xl font-black">Cart is empty</h1>
        <p className="mt-3 text-ink-muted">Add a panjabi from the collection before checkout.</p>
        <Link href="/collection" className="btn-lift btn-shine mt-8 inline-block rounded-full bg-flame-600 px-8 py-4 font-bold text-white">View Collection</Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
      <h1 className="fade-in font-display text-4xl font-black sm:text-5xl">Checkout</h1>
      <p className="fade-in mt-3 text-ink-muted">Add your details — the order will be saved in this browser.</p>

      <div className="mt-6 overflow-visible rounded-2xl border-2 border-amber-400 bg-amber-50 p-5 sm:p-6">
        <h2 className="font-bold text-amber-800">Demo site — please note</h2>
        <p className="mt-2 text-sm leading-relaxed text-amber-900">
          Your order will be saved only in this browser — it will not reach the shop.
          To place a real order, call the shop: <a href={SITE.phoneHref} className="font-bold underline">{SITE.phoneDisplay}</a>.
        </p>
      </div>

      <div className="mt-8 grid items-start gap-8 lg:grid-cols-5">
        <form onSubmit={submit} className="overflow-visible rounded-[20px] border border-ink/10 bg-white p-6 pb-8 sm:p-8 sm:pb-10 lg:col-span-3">
          <div className="space-y-5">
            <div>
              <label htmlFor="name" className="font-bold">Your name *</label>
              <input id="name" value={form.name} onChange={set("name")} placeholder="e.g. Rahim Uddin" className="mt-2 w-full rounded-xl border border-ink/15 px-4 py-3 transition-shadow" />
            </div>
            <div>
              <label htmlFor="phone" className="font-bold">Phone number *</label>
              <input id="phone" value={form.phone} onChange={set("phone")} placeholder="e.g. 01712-345678" inputMode="tel" className="mt-2 w-full rounded-xl border border-ink/15 px-4 py-3 transition-shadow" />
            </div>
            <div>
              <label htmlFor="address" className="font-bold">Full address *</label>
              <textarea id="address" value={form.address} onChange={set("address")} rows={3} placeholder="House/holding, road, area, thana" className="mt-2 w-full rounded-xl border border-ink/15 px-4 py-3 transition-shadow" />
            </div>
            <div>
              <label htmlFor="district" className="font-bold">District</label>
              <select id="district" value={form.district} onChange={set("district")} className="mt-2 w-full rounded-xl border border-ink/15 bg-white px-4 py-3 transition-shadow">
                {DISTRICTS.map((d) => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="note" className="font-bold">Note (optional)</label>
              <textarea id="note" value={form.note} onChange={set("note")} rows={2} placeholder="e.g. I want delivery in the morning" className="mt-2 w-full rounded-xl border border-ink/15 px-4 py-3 transition-shadow" />
            </div>
            {error && <p className="rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">{error}</p>}
            <button type="submit" className="btn-lift btn-shine w-full rounded-full bg-flame-600 py-4 text-base font-bold text-white transition-colors hover:bg-flame-500">
              Complete Order →
            </button>
            <p className="rounded-xl bg-ivory-deep px-4 py-3 text-center text-sm font-semibold leading-relaxed text-ink-muted">
              After submitting, you will get an order ID — see the order details on the Track page.
            </p>
          </div>
        </form>

        <aside className="lg:col-span-2">
          <div className="sticky top-36 rounded-[20px] border border-ink/10 bg-white p-6">
            <h2 className="font-display text-xl font-bold">Order Summary</h2>
            <ul className="mt-5 space-y-3">
              {lines.map((l) => (
                <li key={`${l.slug}-${l.size}`} className="flex justify-between gap-3 text-sm">
                  <span className="leading-relaxed">{l.product.name} · {l.product.colour} · Size {num(l.size)} × {num(l.qty)}</span>
                  <span className="shrink-0 font-bold">{fmt(l.product.price * l.qty)}</span>
                </li>
              ))}
            </ul>
            <div className="mt-5 flex justify-between border-t border-ink/10 pt-5 text-lg">
              <span className="font-bold">Total</span>
              <span className="font-extrabold">{fmt(total)}</span>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-ink-muted">
              All prices are {SITE.demoNote}. Delivery charge is not added yet — call the shop to confirm.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
