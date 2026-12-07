"use client";
import { useState } from "react";
import Link from "next/link";
import { PRODUCTS, SITE, waLink } from "@/lib/site";

export default function WholesalePage() {
  const [form, setForm] = useState({ shop: "", owner: "", phone: "", district: "", items: "", note: "" });
  const [error, setError] = useState("");

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.shop.trim() || !form.owner.trim() || !form.phone.trim()) {
      setError("দোকানের নাম, আপনার নাম ও ফোন নম্বর — তিনটিই দিতে হবে।");
      return;
    }
    const text = [
      `আসসালামু আলাইকুম, পাইকারি অর্ডার করতে চাই।`,
      ``,
      `দোকানের নাম: ${form.shop}`,
      `নাম: ${form.owner}`,
      `ফোন: ${form.phone}`,
      form.district ? `জেলা/এলাকা: ${form.district}` : ``,
      form.items ? `কী কী লাগবে: ${form.items}` : ``,
      form.note ? `নোট: ${form.note}` : ``,
      ``,
      `পাইকারি মূল্য ও ন্যূনতম অর্ডার জানাবেন।`,
    ].filter(Boolean).join("\n");
    window.open(waLink(text), "_blank");
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10 sm:py-14">
      <div className="grid gap-10 lg:grid-cols-2">
        <div>
          <p className="text-xs font-bold tracking-[0.3em] text-flame-600">WHOLESALE · পাইকারি</p>
          <h1 className="mt-2 font-display text-4xl sm:text-6xl font-black leading-tight">দোকানদারদের জন্য <span className="text-gradient-anim">পাইকারি পাঞ্জাবি</span></h1>
          <p className="mt-4 text-lg leading-relaxed text-ink-muted">
            আপনার দোকানের জন্য One Way-এর Elegant Collection বাল্কে নিন — প্রিমিয়াম ফ্যাব্রিক, ১১টি কালার।
          </p>
          <div className="mt-8 space-y-4">
            {[
              { t: "১১টি কালার", d: "Coffee Brown থেকে Deep Plum — পুরো রেঞ্জ।" },
              { t: "প্রিমিয়াম ফ্যাব্রিক", d: "উচ্চ মানের ফ্যাব্রিক — দোকানের গ্রাহকদের জন্য।" },
              { t: "সরাসরি দোকান থেকে", d: "Shop #40, Fulbaria, Dhaka — দেখে নিতে পারেন।" },
            ].map((x) => (
              <div key={x.t} className="rounded-2xl border border-ink/10 bg-white p-5">
                <h2 className="font-display text-xl font-bold">{x.t}</h2>
                <p className="mt-1 font-bangla text-ink-muted">{x.d}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 rounded-2xl bg-ivory-deep border border-ink/10 p-5">
            <p className="font-bold">মনে রাখবেন</p>
            <p className="mt-1 font-bangla text-sm leading-relaxed text-ink-muted">
              পাইকারি মূল্য, ন্যূনতম অর্ডার পরিমাণ ও ডেলিভারি — এগুলো এখনো ভেরিফাই করা হয়নি। WhatsApp-এ দোকানের সাথে সরাসরি কথা বলে ঠিক করুন।
            </p>
          </div>
        </div>

        <form onSubmit={submit} className="h-fit rounded-3xl bg-ink p-6 sm:p-8 text-white lg:sticky lg:top-36">
          <h2 className="font-display text-2xl font-bold">পাইকারি অর্ডারের ফর্ম</h2>
          <p className="mt-1 font-bangla text-sm text-white/70">ফর্মটি WhatsApp-এর মাধ্যমে দোকানে যাবে।</p>
          <div className="mt-6 space-y-4">
            <div>
              <label htmlFor="shop" className="font-bold text-sm">দোকানের নাম *</label>
              <input id="shop" value={form.shop} onChange={set("shop")} placeholder="যেমন: নিউ ফ্যাশন হাউজ" className="mt-1.5 w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white placeholder:text-white/40" />
            </div>
            <div>
              <label htmlFor="owner" className="font-bold text-sm">আপনার নাম *</label>
              <input id="owner" value={form.owner} onChange={set("owner")} placeholder="আপনার নাম" className="mt-1.5 w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white placeholder:text-white/40" />
            </div>
            <div>
              <label htmlFor="phone" className="font-bold text-sm">ফোন / WhatsApp নম্বর *</label>
              <input id="phone" value={form.phone} onChange={set("phone")} placeholder="01XXXXXXXXX" inputMode="tel" className="mt-1.5 w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white placeholder:text-white/40" />
            </div>
            <div>
              <label htmlFor="district" className="font-bold text-sm">জেলা / এলাকা</label>
              <input id="district" value={form.district} onChange={set("district")} placeholder="যেমন: চট্টগ্রাম" className="mt-1.5 w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white placeholder:text-white/40" />
            </div>
            <div>
              <label htmlFor="items" className="font-bold text-sm">কী কী লাগবে (কালার ও পরিমাণ)</label>
              <textarea id="items" value={form.items} onChange={set("items")} rows={3} placeholder="যেমন: Navy Blue ২০ পিস, Olive ১৫ পিস" className="mt-1.5 w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white placeholder:text-white/40" />
            </div>
            <div>
              <label htmlFor="note" className="font-bold text-sm">নোট (ঐচ্ছিক)</label>
              <textarea id="note" value={form.note} onChange={set("note")} rows={2} placeholder="অন্য কিছু জানাতে চাইলে" className="mt-1.5 w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white placeholder:text-white/40" />
            </div>
          </div>
          {error && <p className="mt-4 rounded-xl bg-red-500/20 px-4 py-3 text-sm font-semibold text-red-200">{error}</p>}
          <button type="submit" className="mt-6 w-full rounded-full bg-flame-600 py-4 font-bold hover:bg-flame-500 transition-colors">WhatsApp-এ পাইকারি অর্ডার পাঠান →</button>
          <p className="mt-3 text-center text-xs text-white/60">অথবা সরাসরি কল করুন: {SITE.phoneDisplay}</p>
        </form>
      </div>

      <section className="mt-14">
        <h2 className="font-display text-2xl font-black">পাইকারিতে পাওয়া যাবে</h2>
        <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {PRODUCTS.slice(0, 6).map((p) => (
            <Link key={p.slug} href={`/product/${p.slug}`} className="card-lift rounded-2xl border border-ink/10 bg-white p-4 text-center">
              <span className="mx-auto block h-12 w-12 rounded-full border border-black/10" style={{ background: p.colourHex }} />
              <span className="mt-2 block text-sm font-bold">{p.colour}</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
