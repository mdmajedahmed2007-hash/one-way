"use client";
import { useState } from "react";
import Link from "next/link";
import { PRODUCTS, SITE, saveInquiry, newInquiryId, type WholesaleInquiry } from "@/lib/site";

export default function WholesalePage() {
  const [form, setForm] = useState({ shop: "", owner: "", phone: "", district: "", items: "", note: "" });
  const [error, setError] = useState("");
  const [done, setDone] = useState<WholesaleInquiry | null>(null);

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.shop.trim() || !form.owner.trim() || !form.phone.trim()) {
      setError("দোকানের নাম, আপনার নাম ও ফোন নম্বর — তিনটিই দিতে হবে।");
      return;
    }
    const q: WholesaleInquiry = { id: newInquiryId(), ...form, date: new Date().toISOString() };
    saveInquiry(q);
    setDone(q);
  };

  const reset = () => {
    setForm({ shop: "", owner: "", phone: "", district: "", items: "", note: "" });
    setError("");
    setDone(null);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="grid items-start gap-12 lg:grid-cols-2">
        <div className="fade-in">
          <p className="text-xs font-bold tracking-[0.3em] text-flame-600">পাইকারি</p>
          <h1 className="mt-3 font-display text-4xl font-black leading-tight sm:text-6xl">দোকানদারদের জন্য <span className="text-gradient-anim">পাইকারি পাঞ্জাবি</span></h1>
          <p className="mt-5 text-lg leading-relaxed text-ink-muted">
            আপনার দোকানের জন্য One Way-এর এলিগ্যান্ট কালেকশন বাল্কে নিন — প্রিমিয়াম ফ্যাব্রিক, ১১টি কালার।
          </p>
          <div className="mt-9 space-y-4">
            {[
              { t: "১১টি কালার", d: "কফি ব্রাউন থেকে ডিপ প্লাম — পুরো রেঞ্জ।" },
              { t: "প্রিমিয়াম ফ্যাব্রিক", d: "উচ্চ মানের ফ্যাব্রিক — দোকানের গ্রাহকদের জন্য।" },
              { t: "সরাসরি দোকান থেকে", d: "শপ #৪০, ফুলবাড়িয়া, ঢাকা — দেখে নিতে পারেন।" },
            ].map((x, i) => (
              <div key={x.t} className="stagger rounded-[20px] border border-ink/10 bg-white p-5" style={{ animationDelay: `${i * 90}ms` }}>
                <h2 className="font-display text-xl font-bold">{x.t}</h2>
                <p className="mt-1 leading-relaxed text-ink-muted">{x.d}</p>
              </div>
            ))}
          </div>
          <div className="mt-9 rounded-[20px] border border-ink/10 bg-ivory-deep p-5">
            <p className="font-bold">মনে রাখবেন</p>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              পাইকারি মূল্য, ন্যূনতম অর্ডার পরিমাণ ও ডেলিভারি — এগুলো এখনো ভেরিফাই করা হয়নি। দোকানে কল করে সরাসরি কথা বলে ঠিক করুন।
            </p>
          </div>
        </div>

        {done ? (
          <div className="fade-in overflow-visible rounded-[28px] border-2 border-amber-400 bg-amber-50 p-6 sm:p-8 lg:sticky lg:top-36">
            <p className="pop-in flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-3xl">✓</p>
            <h2 className="mt-5 font-display text-2xl font-bold">আবেদনটি সংরক্ষিত হয়েছে!</h2>
            <p className="mt-3 leading-relaxed text-amber-900">
              আপনার আবেদন আইডি: <span className="font-bold">{done.id}</span>
            </p>
            <p className="mt-3 text-sm leading-relaxed text-amber-900">
              এই আবেদনটি এখন শুধু আপনার এই ব্রাউজারে সংরক্ষিত হয়েছে — এটি দোকানে পৌঁছায়নি।
              পাইকারি মূল্য জানতে দোকানে কল করুন: <a href={SITE.phoneHref} className="font-bold underline">{SITE.phoneDisplay}</a>।
            </p>
            <div className="mt-5 rounded-2xl bg-white p-5 text-sm leading-relaxed">
              <p><span className="font-bold">দোকান:</span> {done.shop}</p>
              <p className="mt-1"><span className="font-bold">নাম:</span> {done.owner} · {done.phone}</p>
              {done.items && <p className="mt-1"><span className="font-bold">যা লাগবে:</span> {done.items}</p>}
            </div>
            <button onClick={reset} className="btn-lift mt-6 w-full rounded-full bg-ink py-4 font-bold text-white transition-colors hover:bg-flame-600">আরেকটি আবেদন করুন</button>
          </div>
        ) : (
          <form onSubmit={submit} className="overflow-visible rounded-[28px] bg-ink p-6 text-white sm:p-8 lg:sticky lg:top-36">
            <h2 className="font-display text-2xl font-bold">পাইকারি অর্ডারের ফর্ম</h2>
            <p className="mt-2 text-sm leading-relaxed text-white/70">ফর্মটি পূরণ করলে আবেদনটি এই ব্রাউজারেই সংরক্ষিত হবে — দোকানে পৌঁছাবে না।</p>
            <div className="mt-7 space-y-4">
              <div>
                <label htmlFor="shop" className="text-sm font-bold">দোকানের নাম *</label>
                <input id="shop" value={form.shop} onChange={set("shop")} placeholder="যেমন: নিউ ফ্যাশন হাউজ" className="mt-1.5 w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white placeholder:text-white/40 transition-shadow" />
              </div>
              <div>
                <label htmlFor="owner" className="text-sm font-bold">আপনার নাম *</label>
                <input id="owner" value={form.owner} onChange={set("owner")} placeholder="আপনার নাম" className="mt-1.5 w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white placeholder:text-white/40 transition-shadow" />
              </div>
              <div>
                <label htmlFor="phone" className="text-sm font-bold">ফোন নম্বর *</label>
                <input id="phone" value={form.phone} onChange={set("phone")} placeholder="যেমন: ০১৭১২-৩৪৫৬৭৮" inputMode="tel" className="mt-1.5 w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white placeholder:text-white/40 transition-shadow" />
              </div>
              <div>
                <label htmlFor="district" className="text-sm font-bold">জেলা / এলাকা</label>
                <input id="district" value={form.district} onChange={set("district")} placeholder="যেমন: চট্টগ্রাম" className="mt-1.5 w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white placeholder:text-white/40 transition-shadow" />
              </div>
              <div>
                <label htmlFor="items" className="text-sm font-bold">কী কী লাগবে (কালার ও পরিমাণ)</label>
                <textarea id="items" value={form.items} onChange={set("items")} rows={3} placeholder="যেমন: নেভি ব্লু ২০ পিস, অলিভ ১৫ পিস" className="mt-1.5 w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white placeholder:text-white/40 transition-shadow" />
              </div>
              <div>
                <label htmlFor="note" className="text-sm font-bold">নোট (ঐচ্ছিক)</label>
                <textarea id="note" value={form.note} onChange={set("note")} rows={2} placeholder="অন্য কিছু জানাতে চাইলে" className="mt-1.5 w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white placeholder:text-white/40 transition-shadow" />
              </div>
            </div>
            {error && <p className="mt-5 rounded-xl bg-red-500/20 px-4 py-3 text-sm font-semibold text-red-200">{error}</p>}
            <button type="submit" className="btn-lift mt-7 w-full rounded-full bg-flame-600 py-4 font-bold transition-colors hover:bg-flame-500">পাইকারি আবেদন পাঠান →</button>
            <p className="mt-4 text-center text-xs leading-relaxed text-white/60">অথবা সরাসরি কল করুন: <a href={SITE.phoneHref} className="font-bold text-white underline">{SITE.phoneDisplay}</a></p>
          </form>
        )}
      </div>

      <section className="mt-16">
        <h2 className="reveal font-display text-2xl font-black">পাইকারিতে পাওয়া যাবে</h2>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {PRODUCTS.slice(0, 6).map((p, i) => (
            <Link key={p.slug} href={`/product/${p.slug}`} className="stagger card-lift rounded-2xl border border-ink/10 bg-white p-4 text-center" style={{ animationDelay: `${i * 60}ms` }}>
              <span className="mx-auto block h-12 w-12 rounded-full border border-black/10" style={{ background: p.colourHex }} />
              <span className="mt-2 block text-sm font-bold">{p.colour}</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
