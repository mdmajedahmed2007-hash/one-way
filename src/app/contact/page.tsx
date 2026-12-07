"use client";
import { useState } from "react";
import { SITE, saveMessage, newMessageId, type ContactMessage } from "@/lib/site";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", phone: "", message: "" });
  const [error, setError] = useState("");
  const [done, setDone] = useState<ContactMessage | null>(null);

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.message.trim()) {
      setError("Name and message — both are required.");
      return;
    }
    const m: ContactMessage = { id: newMessageId(), ...form, date: new Date().toISOString() };
    saveMessage(m);
    setDone(m);
  };

  const reset = () => {
    setForm({ name: "", phone: "", message: "" });
    setError("");
    setDone(null);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14">
      <p className="fade-in text-xs font-bold tracking-[0.3em] text-flame-600">CONTACT</p>
      <h1 className="fade-in mt-3 font-display text-4xl font-black sm:text-6xl">Contact Us</h1>
      <p className="fade-in mt-4 max-w-2xl leading-relaxed text-ink-muted">
        Any question, wholesale order or showroom address — call us, or fill in the form below.
      </p>

      <div className="mt-12 grid items-start gap-8 lg:grid-cols-5">
        <div className="space-y-4 lg:col-span-2">
          {[
            { t: "Phone (call us)", d: SITE.phoneDisplay, href: SITE.phoneHref },
            { t: "Address", d: SITE.address },
            { t: "Facebook Page", d: "facebook.com/Onewaybdshop — 65K followers", href: SITE.facebook },
            { t: "Website", d: "onewaybd.com", href: SITE.website },
          ].map((x, i) => (
            <div key={x.t} className="stagger rounded-[20px] border border-ink/10 bg-white p-5" style={{ animationDelay: `${i * 80}ms` }}>
              <p className="text-xs font-bold tracking-widest text-flame-600">{x.t.toUpperCase()}</p>
              {x.href ? (
                <a href={x.href} target="_blank" rel="noopener noreferrer" className="mt-1.5 block font-bold transition-colors hover:text-flame-600">{x.d}</a>
              ) : (
                <p className="mt-1.5 font-bold">{x.d}</p>
              )}
            </div>
          ))}
          <a href={SITE.phoneHref} className="btn-lift btn-shine block rounded-full bg-ink py-4 text-center font-bold text-white transition-colors hover:bg-flame-600">
            Call: {SITE.phoneDisplay}
          </a>
        </div>

        {done ? (
          <div className="fade-in overflow-visible rounded-[28px] border-2 border-amber-400 bg-amber-50 p-6 sm:p-8 lg:col-span-3">
            <p className="pop-in flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-3xl">✓</p>
            <h2 className="mt-5 font-display text-2xl font-bold">Your message has been saved!</h2>
            <p className="mt-3 leading-relaxed text-amber-900">
              Your message ID: <span className="font-bold">{done.id}</span>
            </p>
            <p className="mt-3 text-sm leading-relaxed text-amber-900">
              This message is now saved only in this browser — it has not reached the shop.
              To get a quick reply, call the shop: <a href={SITE.phoneHref} className="font-bold underline">{SITE.phoneDisplay}</a>.
            </p>
            <button onClick={reset} className="btn-lift mt-6 rounded-full bg-ink px-7 py-3.5 font-bold text-white transition-colors hover:bg-flame-600">Write another message</button>
          </div>
        ) : (
          <form onSubmit={submit} className="overflow-visible rounded-[28px] border border-ink/10 bg-white p-6 sm:p-8 lg:col-span-3">
            <h2 className="font-display text-2xl font-bold">Send a Message</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">Fill in the form and the message will be saved in this browser — it will not reach the shop.</p>
            <div className="mt-6 space-y-5">
              <div>
                <label htmlFor="name" className="font-bold">Your name *</label>
                <input id="name" value={form.name} onChange={set("name")} placeholder="Your name" className="mt-2 w-full rounded-xl border border-ink/15 px-4 py-3 transition-shadow" />
              </div>
              <div>
                <label htmlFor="phone" className="font-bold">Phone number (optional)</label>
                <input id="phone" value={form.phone} onChange={set("phone")} placeholder="e.g. 01712-345678" inputMode="tel" className="mt-2 w-full rounded-xl border border-ink/15 px-4 py-3 transition-shadow" />
              </div>
              <div>
                <label htmlFor="message" className="font-bold">Message *</label>
                <textarea id="message" value={form.message} onChange={set("message")} rows={5} placeholder="Write your question or comment…" className="mt-2 w-full rounded-xl border border-ink/15 px-4 py-3 transition-shadow" />
              </div>
            </div>
            {error && <p className="mt-5 rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">{error}</p>}
            <button type="submit" className="btn-lift btn-shine mt-6 w-full rounded-full bg-flame-600 py-4 font-bold text-white transition-colors hover:bg-flame-500">Save Message →</button>
          </form>
        )}
      </div>
    </div>
  );
}
