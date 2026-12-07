"use client";
import { useState } from "react";
import { SITE, waLink } from "@/lib/site";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", phone: "", message: "" });
  const [error, setError] = useState("");

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.message.trim()) {
      setError("নাম ও মেসেজ — দুটোই দিতে হবে।");
      return;
    }
    const text = [
      `আসসালামু আলাইকুম, One Way-কে মেসেজ।`,
      ``,
      `নাম: ${form.name}`,
      form.phone ? `ফোন: ${form.phone}` : ``,
      ``,
      form.message,
    ].filter(Boolean).join("\n");
    window.open(waLink(text), "_blank");
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10 sm:py-14">
      <p className="text-xs font-bold tracking-[0.3em] text-flame-600">CONTACT</p>
      <h1 className="mt-2 font-display text-4xl sm:text-6xl font-black">যোগাযোগ করুন</h1>
      <p className="mt-3 max-w-2xl font-bangla text-ink-muted leading-relaxed">
        যেকোনো প্রশ্ন, পাইকারি অর্ডার বা শোরুমের ঠিকানা — WhatsApp-এ মেসেজ করুন, অথবা নিচের ফর্মটি পূরণ করুন।
      </p>

      <div className="mt-10 grid gap-8 lg:grid-cols-5">
        <div className="lg:col-span-2 space-y-4">
          {[
            { t: "ফোন / WhatsApp", d: SITE.phoneDisplay, href: SITE.whatsapp },
            { t: "ঠিকানা", d: SITE.address },
            { t: "Facebook পেজ", d: "facebook.com/Onewaybdshop — 65K ফলোয়ার", href: SITE.facebook },
            { t: "ওয়েবসাইট", d: "onewaybd.com", href: SITE.website },
          ].map((x) => (
            <div key={x.t} className="rounded-2xl border border-ink/10 bg-white p-5">
              <p className="text-xs font-bold tracking-widest text-flame-600">{x.t.toUpperCase()}</p>
              {x.href ? (
                <a href={x.href} target="_blank" rel="noopener noreferrer" className="mt-1 block font-bold hover:text-flame-600">{x.d}</a>
              ) : (
                <p className="mt-1 font-bold">{x.d}</p>
              )}
            </div>
          ))}
          <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="block rounded-full bg-[#25D366] py-4 text-center font-bold text-white hover:opacity-90 transition-opacity">
            WhatsApp-এ সরাসরি মেসেজ করুন
          </a>
        </div>

        <form onSubmit={submit} className="lg:col-span-3 h-fit rounded-3xl border border-ink/10 bg-white p-6 sm:p-8 space-y-5">
          <h2 className="font-display text-2xl font-bold">মেসেজ পাঠান</h2>
          <p className="font-bangla text-sm text-ink-muted">ফর্মটি WhatsApp-এর মাধ্যমে দোকানে যাবে।</p>
          <div>
            <label htmlFor="name" className="font-bold">আপনার নাম *</label>
            <input id="name" value={form.name} onChange={set("name")} placeholder="আপনার নাম" className="mt-2 w-full rounded-xl border border-ink/15 px-4 py-3" />
          </div>
          <div>
            <label htmlFor="phone" className="font-bold">ফোন নম্বর (ঐচ্ছিক)</label>
            <input id="phone" value={form.phone} onChange={set("phone")} placeholder="01XXXXXXXXX" inputMode="tel" className="mt-2 w-full rounded-xl border border-ink/15 px-4 py-3" />
          </div>
          <div>
            <label htmlFor="message" className="font-bold">মেসেজ *</label>
            <textarea id="message" value={form.message} onChange={set("message")} rows={5} placeholder="আপনার প্রশ্ন বা মন্তব্য লিখুন…" className="mt-2 w-full rounded-xl border border-ink/15 px-4 py-3" />
          </div>
          {error && <p className="rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">{error}</p>}
          <button type="submit" className="w-full rounded-full bg-flame-600 py-4 font-bold text-white hover:bg-flame-500 transition-colors">WhatsApp-এ মেসেজ পাঠান →</button>
        </form>
      </div>
    </div>
  );
}
