import Link from "next/link";
import Image from "next/image";
import Marquee from "@/components/Marquee";
import ProductCard from "@/components/ProductCard";
import { PRODUCTS, SITE, fmt, COLLECTION_NAME } from "@/lib/site";

const MARQUEE_ITEMS = ["EID 2026", "PREMIUM PANJABI", "WHOLESALE AVAILABLE", "ELEGANT COLLECTION", "TRENDY · SIMPLE · CLASSY"];

export default function Home() {
  const featured = PRODUCTS.find((p) => p.featured)!;
  const best = PRODUCTS.filter((p) => !p.featured).slice(0, 8);
  const colours = [...new Set(PRODUCTS.map((p) => p.colour))];
  return (
    <>
      {/* ---------- HERO: editorial, banner-led ---------- */}
      <section className="relative overflow-hidden bg-ivory">
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-flame-500/15 blur-3xl" />
        <div className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-gold/15 blur-3xl" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 pt-10 sm:pt-16 pb-8 relative">
          <div className="rise rise-1 flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-ink px-4 py-1.5 text-xs font-bold tracking-widest text-white">EID 2026 COLLECTION</span>
            <span className="rounded-full border border-flame-600/40 bg-white px-4 py-1.5 text-xs font-bold tracking-widest text-flame-700">WHOLESALE + RETAIL</span>
            <span className="font-bangla text-sm font-semibold text-ink-muted">ঈদ ২০২৬ — এলিগ্যান্ট কালেকশন</span>
          </div>
          <h1 className="rise rise-2 mt-6 font-display font-black leading-[0.9] tracking-tight">
            <span className="block text-[13vw] sm:text-7xl lg:text-8xl">MEN&rsquo;S FASHION</span>
            <span className="block text-[22vw] sm:text-[120px] lg:text-[150px] text-gradient-anim">PANJABI</span>
          </h1>
          <p className="rise rise-3 mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-ink-muted">
            Desi heritage with contemporary fashion — প্রিমিয়াম ফ্যাব্রিক, এলিগ্যান্ট কাট, আর
            <span className="font-semibold text-ink"> Trendy | Simple &amp; Classy</span> স্টাইল। খুচরা ও পাইকারি — দুটোই।
          </p>
          <div className="rise rise-4 mt-7 flex flex-wrap gap-3">
            <Link href="/collection" className="btn-arrow inline-flex items-center gap-2 rounded-full bg-flame-600 px-7 py-3.5 text-base font-bold text-white shadow-lg shadow-flame-600/30 hover:bg-flame-500 transition-colors">
              কালেকশন দেখুন
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
            </Link>
            <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border-2 border-ink px-7 py-3.5 text-base font-bold hover:bg-ink hover:text-white transition-colors">
              WhatsApp-এ অর্ডার করুন
            </a>
          </div>
          {/* Trust row — verified claims only */}
          <div className="rise rise-5 mt-9 grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-3xl">
            {[
              { t: "Premium Fabrics", d: "উচ্চ মানের ফ্যাব্রিক" },
              { t: "Wholesale Available", d: "দোকানদারদের জন্য পাইকারি" },
              { t: "Fulbaria Showroom", d: "Shop #40, Fulbaria, Dhaka" },
            ].map((x) => (
              <div key={x.t} className="rounded-xl border border-ink/10 bg-white px-4 py-3">
                <p className="font-bold text-sm">{x.t}</p>
                <p className="font-bangla text-xs text-ink-muted mt-0.5">{x.d}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="rise rise-3 mx-auto max-w-7xl px-4 sm:px-6 pb-12">
          <div className="overflow-hidden rounded-3xl shadow-2xl shadow-ink/20">
            <Image src="/banner.jpg" alt="One Way Premium Panjabi — Eid 2026 banner, two models" width={1600} height={546} className="w-full h-auto" priority sizes="(max-width: 1280px) 100vw, 1280px" />
          </div>
        </div>
      </section>

      <Marquee items={MARQUEE_ITEMS} />

      {/* ---------- BIG NUMBERS ---------- */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12 grid grid-cols-3 gap-4 text-center">
          {[
            { n: "65K", l: "Facebook ফলোয়ার" },
            { n: "11", l: "কালার ভ্যারিয়েশন" },
            { n: "2026", l: "ঈদ কালেকশন" },
          ].map((s) => (
            <div key={s.l} className="reveal">
              <p className="font-display text-5xl sm:text-7xl font-black text-gradient-anim">{s.n}</p>
              <p className="mt-2 font-bangla text-sm sm:text-base font-semibold text-ink-muted">{s.l}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- FEATURED: Deep Plum (only high-res image) ---------- */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-14">
        <div className="reveal grid gap-8 lg:grid-cols-2 items-center overflow-hidden rounded-3xl bg-ink text-white">
          <div className="relative mx-auto w-full max-w-[440px] p-6 sm:p-8">
            <Image src={featured.image} alt="Deep Plum — Premium Panjabi" width={1641} height={2048} className="w-full h-auto rounded-2xl" sizes="(max-width: 1024px) 90vw, 440px" />
          </div>
          <div className="px-6 pb-10 sm:px-10 lg:py-12 lg:pl-0">
            <p className="text-xs font-bold tracking-[0.3em] text-flame-400">FEATURED · ঈদ ২০২৬</p>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl font-black leading-tight">Deep Plum —<br />গভীর রঙ, গভীর ছাপ।</h2>
            <p className="mt-4 text-white/70 leading-relaxed">
              Elegant Collection-এর সবচেয়ে প্রিমিয়াম শেড। ঈদের দিনে, জুম্মায়, বিয়ের অনুষ্ঠানে — একটাই পাঞ্জাবি যথেষ্ট।
            </p>
            <p className="mt-5 flex items-baseline gap-3">
              <span className="font-display text-4xl font-black">{fmt(featured.price)}</span>
              <span className="text-sm font-semibold text-white/60">{SITE.demoNote}</span>
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href={`/product/${featured.slug}`} className="rounded-full bg-flame-600 px-7 py-3.5 font-bold hover:bg-flame-500 transition-colors">বিস্তারিত দেখুন</Link>
              <Link href="/collection" className="rounded-full border border-white/30 px-7 py-3.5 font-bold hover:bg-white hover:text-ink transition-colors">সব কালার দেখুন</Link>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- SHOP BY COLOUR ---------- */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 pb-14">
        <div className="reveal flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-bold tracking-[0.3em] text-flame-600">SHOP BY COLOUR</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-black">আপনার রঙটি বেছে নিন</h2>
          </div>
          <Link href="/collection" className="font-bold text-flame-600 hover:text-flame-700">সব দেখুন →</Link>
        </div>
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {PRODUCTS.slice(0, 6).map((p) => (
            <Link key={p.slug} href={`/product/${p.slug}`} className="reveal card-lift rounded-2xl border border-ink/10 bg-white p-4 text-center">
              <span className="mx-auto block h-14 w-14 rounded-full border-2 border-white shadow-md ring-1 ring-ink/10" style={{ background: p.colourHex }} />
              <span className="mt-3 block font-bold text-sm">{p.colour}</span>
              <span className="mt-0.5 block text-xs text-ink-muted">{fmt(p.price)} <span className="text-[10px]">({SITE.demoNote})</span></span>
            </Link>
          ))}
        </div>
        <p className="mt-4 text-sm text-ink-muted">মোট {colours.length}টি কালার — {colours.join(" · ")}</p>
      </section>

      {/* ---------- BEST SELLERS grid ---------- */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-14">
          <div className="reveal flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-bold tracking-[0.3em] text-flame-600">ELEGANT COLLECTION</p>
              <h2 className="mt-2 font-display text-3xl sm:text-5xl font-black">ঈদ ২০২৬ — বেস্ট পাঞ্জাবি</h2>
            </div>
            <Link href="/collection" className="btn-arrow inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-bold text-white hover:bg-flame-600 transition-colors">
              পুরো কালেকশন
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
            </Link>
          </div>
          <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {best.map((p, i) => <ProductCard key={p.slug} product={p} index={i} />)}
          </div>
        </div>
      </section>

      {/* ---------- HOW TO ORDER timeline ---------- */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-14">
        <div className="reveal text-center">
          <p className="text-xs font-bold tracking-[0.3em] text-flame-600">HOW TO ORDER</p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-black">অর্ডার করা খুব সহজ — ৩ ধাপে</h2>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {[
            { n: "০১", t: "পছন্দ করুন", d: "কালেকশন থেকে পাঞ্জাবি বেছে নিন — রঙ আর সাইজ সিলেক্ট করুন।" },
            { n: "০২", t: "কার্টে যোগ করুন", d: "চেকআউটে নাম, ফোন আর ঠিকানা দিন। অর্ডারটি WhatsApp-এ যাবে।" },
            { n: "০৩", t: "WhatsApp-এ কনফার্ম", d: "মেসেজটি পাঠালেই দোকান থেকে কনফার্মেশন পাবেন। মূল্য আর ডেলিভারি সেখানেই ঠিক হবে।" },
          ].map((s) => (
            <div key={s.n} className="reveal relative rounded-2xl border border-ink/10 bg-white p-7">
              <p className="font-display text-6xl font-black text-outline">{s.n}</p>
              <h3 className="mt-3 font-display text-2xl font-bold">{s.t}</h3>
              <p className="mt-2 font-bangla leading-relaxed text-ink-muted">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- DARK WHOLESALE BAND ---------- */}
      <section className="bg-ink text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-16 grid gap-10 lg:grid-cols-2 items-center">
          <div className="reveal">
            <p className="text-xs font-bold tracking-[0.3em] text-flame-400">WHOLESALE — পাইকারি</p>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl font-black leading-tight">দোকানদারদের জন্য<br /><span className="text-gradient-anim">পাইকারি পাঞ্জাবি।</span></h2>
            <p className="mt-4 text-white/70 leading-relaxed">
              আপনার দোকানের জন্য বাল্ক অর্ডার করুন — প্রিমিয়াম ফ্যাব্রিক, এলিগ্যান্ট কালেকশন। পাইকারি মূল্য আর ন্যূনতম অর্ডার জানতে WhatsApp-এ মেসেজ করুন।
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/wholesale" className="rounded-full bg-flame-600 px-7 py-3.5 font-bold hover:bg-flame-500 transition-colors">পাইকারি অর্ডার করুন</Link>
              <a href={SITE.facebook} target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/30 px-7 py-3.5 font-bold hover:bg-white hover:text-ink transition-colors">Facebook পেজ দেখুন</a>
            </div>
          </div>
          <blockquote className="reveal rounded-3xl border border-white/10 bg-white/5 p-8 sm:p-10">
            <p className="font-display text-2xl sm:text-3xl font-bold leading-snug">
              &ldquo;Desi heritage with contemporary fashion — allowing you to stand out at any cultural event.&rdquo;
            </p>
            <footer className="mt-5 text-sm text-white/60">— One Way, Elegant Collection</footer>
            <p className="mt-6 font-bangla text-white/70 leading-relaxed">
              ঐতিহ্যের সাথে আধুনিক ফ্যাশন — এটাই One Way-এর পরিচয়।
            </p>
          </blockquote>
        </div>
      </section>

      {/* ---------- VISIT / CTA ---------- */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-14">
        <div className="reveal rounded-3xl bg-ivory-deep border border-ink/10 px-6 py-10 sm:px-10 text-center">
          <h2 className="font-display text-3xl sm:text-4xl font-black">সরাসরি দেখে কিনতে চান?</h2>
          <p className="mt-3 font-bangla text-ink-muted">শোরুমে আসুন — {SITE.address} · ফোন: {SITE.phoneDisplay}</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="rounded-full bg-ink px-7 py-3.5 font-bold text-white hover:bg-flame-600 transition-colors">WhatsApp: {SITE.phoneDisplay}</a>
            <Link href="/contact" className="rounded-full border-2 border-ink px-7 py-3.5 font-bold hover:bg-ink hover:text-white transition-colors">যোগাযোগের পাতা</Link>
          </div>
          <p className="mt-5 text-xs text-ink-muted">সাইটের সব মূল্য ডেমো মূল্য — আসল মূল্য, ডেলিভারি চার্জ ও ক্যাশ অন ডেলিভারি দোকান থেকে কনফার্ম করতে হবে।</p>
        </div>
      </section>
    </>
  );
}
