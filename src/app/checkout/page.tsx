"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/components/CartProvider";
import { getProduct, fmt, SITE, newOrderId, saveOrder, orderWhatsAppText, waLink, type Order } from "@/lib/site";

const DISTRICTS = ["ঢাকা", "চট্টগ্রাম", "সিলেট", "খুলনা", "রাজশাহী", "বরিশাল", "রংপুর", "ময়মনসিংহ", "কুমিল্লা", "নারায়ণগঞ্জ", "গাজীপুর", "অন্যান্য"];

export default function CheckoutPage() {
  const { items, clear } = useCart();
  const router = useRouter();
  const [form, setForm] = useState({ name: "", phone: "", address: "", district: "ঢাকা", note: "" });
  const [error, setError] = useState("");

  const lines = items.map((it) => ({ ...it, product: getProduct(it.slug)! })).filter((l) => l.product);
  const total = lines.reduce((s, l) => s + l.product.price * l.qty, 0);

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (lines.length === 0) { setError("কার্ট খালি — প্রথমে পাঞ্জাবি যোগ করুন।"); return; }
    if (!form.name.trim() || !form.phone.trim() || !form.address.trim()) {
      setError("নাম, ফোন নম্বর ও ঠিকানা — তিনটিই দিতে হবে।");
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
    window.open(waLink(orderWhatsAppText(order)), "_blank");
    router.push(`/order-success?id=${order.id}`);
  };

  if (lines.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 sm:px-6 py-20 text-center">
        <h1 className="font-display text-4xl font-black">কার্ট খালি</h1>
        <p className="mt-3 font-bangla text-ink-muted">চেকআউট করতে প্রথমে কালেকশন থেকে পাঞ্জাবি যোগ করুন।</p>
        <Link href="/collection" className="mt-7 inline-block rounded-full bg-flame-600 px-8 py-3.5 font-bold text-white">কালেকশন দেখুন</Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 py-10 sm:py-14">
      <h1 className="font-display text-4xl sm:text-5xl font-black">চেকআউট</h1>
      <p className="mt-2 font-bangla text-ink-muted">তথ্য দিন — অর্ডারটি WhatsApp-এর মাধ্যমে দোকানে পাঠানো হবে।</p>

      <div className="mt-8 grid gap-8 lg:grid-cols-5">
        <form onSubmit={submit} className="lg:col-span-3 rounded-2xl border border-ink/10 bg-white p-6 sm:p-8 space-y-5">
          <div>
            <label htmlFor="name" className="font-bold">আপনার নাম *</label>
            <input id="name" value={form.name} onChange={set("name")} placeholder="যেমন: রহিম উদ্দিন" className="mt-2 w-full rounded-xl border border-ink/15 px-4 py-3" />
          </div>
          <div>
            <label htmlFor="phone" className="font-bold">ফোন নম্বর *</label>
            <input id="phone" value={form.phone} onChange={set("phone")} placeholder="01XXXXXXXXX" inputMode="tel" className="mt-2 w-full rounded-xl border border-ink/15 px-4 py-3" />
          </div>
          <div>
            <label htmlFor="address" className="font-bold">সম্পূর্ণ ঠিকানা *</label>
            <textarea id="address" value={form.address} onChange={set("address")} rows={3} placeholder="বাড়ি/হোল্ডিং, রোড, এলাকা, থানা" className="mt-2 w-full rounded-xl border border-ink/15 px-4 py-3" />
          </div>
          <div>
            <label htmlFor="district" className="font-bold">জেলা</label>
            <select id="district" value={form.district} onChange={set("district")} className="mt-2 w-full rounded-xl border border-ink/15 bg-white px-4 py-3">
              {DISTRICTS.map((d) => <option key={d} value={d}>{d}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="note" className="font-bold">নোট (ঐচ্ছিক)</label>
            <textarea id="note" value={form.note} onChange={set("note")} rows={2} placeholder="যেমন: ঈদের আগে লাগবে" className="mt-2 w-full rounded-xl border border-ink/15 px-4 py-3" />
          </div>
          {error && <p className="rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">{error}</p>}
          <button type="submit" className="w-full rounded-full bg-flame-600 py-4 text-base font-bold text-white hover:bg-flame-500 transition-colors">
            WhatsApp-এ অর্ডার পাঠান →
          </button>
          <p className="text-center text-sm font-semibold text-ink-muted">
            অর্ডার সাবমিট করলে WhatsApp খুলবে — মেসেজটি পাঠালেই অর্ডার দোকানে পৌঁছাবে।
          </p>
        </form>

        <aside className="lg:col-span-2">
          <div className="rounded-2xl border border-ink/10 bg-white p-6 sticky top-36">
            <h2 className="font-display text-xl font-bold">অর্ডার সারাংশ</h2>
            <ul className="mt-4 space-y-3">
              {lines.map((l) => (
                <li key={`${l.slug}-${l.size}`} className="flex justify-between gap-3 text-sm">
                  <span>{l.product.name} · {l.product.colour} · সাইজ {l.size} × {l.qty}</span>
                  <span className="font-bold shrink-0">{fmt(l.product.price * l.qty)}</span>
                </li>
              ))}
            </ul>
            <div className="mt-4 border-t border-ink/10 pt-4 flex justify-between text-lg">
              <span className="font-bold">মোট</span>
              <span className="font-extrabold">{fmt(total)}</span>
            </div>
            <p className="mt-2 text-xs text-ink-muted">
              সব মূল্য {SITE.demoNote}। ডেলিভারি চার্জ এখনো যোগ হয়নি — দোকান WhatsApp-এ কনফার্ম করবে।
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
