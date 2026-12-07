import Link from "next/link";
import Image from "next/image";
import Marquee from "@/components/Marquee";
import ProductCard from "@/components/ProductCard";
import { PRODUCTS, SITE, fmt, num } from "@/lib/site";

const MARQUEE_ITEMS = ["New Collection", "Premium Panjabi", "Wholesale Available", "Elegant Collection", "Trendy · Simple · Classy"];

export default function Home() {
  const featured = PRODUCTS.find((p) => p.featured)!;
  const best = PRODUCTS.filter((p) => !p.featured).slice(0, 8);
  const colours = [...new Set(PRODUCTS.map((p) => p.colour))];
  return (
    <>
      {/* ---------- HERO: layered editorial composition ---------- */}
      <section className="relative overflow-hidden bg-ivory">
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-flame-500/15 blur-3xl" />
        <div className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-gold/15 blur-3xl" />
        <p aria-hidden="true" className="pointer-events-none absolute -bottom-6 left-0 select-none whitespace-nowrap font-display text-[26vw] font-black leading-none text-outline opacity-40 lg:text-[220px]">PANJABI</p>
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-14 pt-10 sm:px-6 sm:pt-16 lg:grid-cols-12 lg:pb-20">
          <div className="lg:col-span-7">
            <div className="rise rise-1 flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-ink px-4 py-1.5 text-xs font-bold tracking-widest text-white">New Collection</span>
              <span className="rounded-full border border-flame-600/40 bg-white px-4 py-1.5 text-xs font-bold tracking-widest text-flame-700">Wholesale + Retail</span>
              <span className="text-sm font-semibold text-ink-muted">Elegant Collection</span>
            </div>
            <h1 className="mt-7 font-display font-black leading-[0.95] tracking-tight">
              <span className="line-mask text-[11vw] text-ink sm:text-6xl lg:text-7xl"><span className="line-up line-up-1">Men&apos;s Fashion</span></span>
              <span className="line-mask text-gradient-anim mt-1 text-[24vw] sm:text-[120px] lg:text-[148px]"><span className="line-up line-up-2">Panjabi</span></span>
            </h1>
            <p className="rise rise-3 mt-6 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
              Desi heritage meets modern fashion — premium fabric, elegant cuts, and
              <span className="font-semibold text-ink"> Trendy | Simple &amp; Classy</span> style. Retail and wholesale — both.
            </p>
            <div className="rise rise-4 mt-8 flex flex-wrap gap-3">
              <Link href="/collection" className="btn-arrow btn-lift btn-shine inline-flex items-center gap-2 rounded-full bg-flame-600 px-8 py-4 text-base font-bold text-white shadow-lg shadow-flame-600/30 transition-colors hover:bg-flame-500">
                View Collection
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
              </Link>
              <a href={SITE.phoneHref} className="btn-lift inline-flex items-center gap-2 rounded-full border-2 border-ink px-8 py-4 text-base font-bold transition-colors hover:bg-ink hover:text-white">
                Call: {SITE.phoneDisplay}
              </a>
            </div>
            <div className="rise rise-5 mt-10 flex flex-wrap gap-x-8 gap-y-4">
              {[
                { n: "65K", l: "Facebook followers" },
                { n: "11", l: "Colour variations" },
                { n: "38–46", l: "Size range" },
              ].map((s) => (
                <div key={s.l}>
                  <p className="font-display text-2xl font-black sm:text-3xl">{s.n}</p>
                  <p className="mt-0.5 text-xs font-semibold text-ink-muted sm:text-sm">{s.l}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Layered banner composition */}
          <div className="hero-card relative lg:col-span-5">
            <div aria-hidden="true" className="absolute inset-0 rotate-2 rounded-[28px] border-2 border-flame-600/30" />
            <div aria-hidden="true" className="absolute -left-4 -top-4 -rotate-3 rounded-[28px] border-2 border-gold/40" style={{ inset: "12px" }} />
            <div className="zoom-wrap relative overflow-hidden rounded-[28px] shadow-2xl shadow-ink/25">
              <Image src="/banner.jpg" alt="One Way premium panjabi — new collection banner, two models" width={1600} height={546} className="h-auto w-full" priority sizes="(max-width: 1024px) 100vw, 480px" />
            </div>
            <span className="floaty absolute -left-2 top-5 rounded-full bg-ink px-4 py-2 text-xs font-bold text-white shadow-lg sm:-left-5">✦ New Collection</span>
            <Link href={`/product/${featured.slug}`} className="card-lift absolute -bottom-5 right-3 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-xl shadow-ink/20 sm:right-5">
              <span className="relative block h-12 w-12 overflow-hidden rounded-xl bg-ivory-deep">
                <Image src={featured.image} alt={featured.name} fill className="object-cover" sizes="48px" />
              </span>
              <span>
                <span className="block text-sm font-extrabold">{featured.name} · {fmt(featured.price)}</span>
                <span className="block text-[11px] font-semibold text-flame-600">{SITE.demoNote} · View details →</span>
              </span>
            </Link>
          </div>
        </div>
      </section>

      <Marquee items={MARQUEE_ITEMS} />

      {/* ---------- BIG NUMBERS ---------- */}
      <section className="bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-3 gap-4 px-4 py-14 text-center sm:px-6">
          {[
            { n: "65K", l: "Facebook followers" },
            { n: "11", l: "Colour variations" },
            { n: "38–46", l: "Size range" },
          ].map((s) => (
            <div key={s.l} className="reveal border-ink/10 px-2 sm:border-l sm:first:border-l-0">
              <p className="text-gradient-anim font-display text-4xl font-black sm:text-7xl">{s.n}</p>
              <p className="mt-2 text-xs font-semibold text-ink-muted sm:text-base">{s.l}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- FEATURED: Deep Plum ---------- */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="reveal-scale grid items-center gap-8 overflow-hidden rounded-[28px] bg-ink text-white lg:grid-cols-2">
          <div className="zoom-wrap relative mx-auto w-full max-w-[440px] p-6 sm:p-8">
            <Image src={featured.image} alt="Deep Plum — premium panjabi" width={1641} height={2048} className="h-auto w-full rounded-2xl" sizes="(max-width: 1024px) 90vw, 440px" />
          </div>
          <div className="px-6 pb-10 sm:px-10 lg:py-14 lg:pl-0">
            <p className="text-xs font-bold tracking-[0.3em] text-flame-400">FEATURED · NEW COLLECTION</p>
            <h2 className="mt-4 font-display text-4xl font-black leading-tight sm:text-5xl">Deep Plum —<br />deep colour, deep impression.</h2>
            <p className="mt-5 max-w-lg leading-relaxed text-white/70">
              The most premium shade of the Elegant Collection. For any cultural occasion — one panjabi is enough.
            </p>
            <p className="mt-6 flex flex-wrap items-baseline gap-3">
              <span className="font-display text-4xl font-black">{fmt(featured.price)}</span>
              <span className="text-sm font-semibold text-white/60">{SITE.demoNote}</span>
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href={`/product/${featured.slug}`} className="btn-lift btn-shine rounded-full bg-flame-600 px-8 py-4 font-bold transition-colors hover:bg-flame-500">View Details</Link>
              <Link href="/collection" className="btn-lift rounded-full border border-white/30 px-8 py-4 font-bold transition-colors hover:bg-white hover:text-ink">See All Colours</Link>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- SHOP BY COLOUR ---------- */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
        <div className="reveal flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-bold tracking-[0.3em] text-flame-600">SHOP BY COLOUR</p>
            <h2 className="mt-3 font-display text-3xl font-black sm:text-4xl">Pick your colour</h2>
          </div>
          <Link href="/collection" className="font-bold text-flame-600 transition-colors hover:text-flame-700">View all →</Link>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {PRODUCTS.slice(0, 6).map((p, i) => (
            <Link key={p.slug} href={`/product/${p.slug}`} className="stagger card-lift rounded-2xl border border-ink/10 bg-white p-5 text-center" style={{ animationDelay: `${i * 70}ms` }}>
              <span className="mx-auto block h-14 w-14 rounded-full border-2 border-white shadow-md ring-1 ring-ink/10" style={{ background: p.colourHex }} />
              <span className="mt-3 block text-sm font-bold">{p.colour}</span>
              <span className="mt-1 block text-xs text-ink-muted">{fmt(p.price)} <span className="text-[10px]">({SITE.demoNote})</span></span>
            </Link>
          ))}
        </div>
        <p className="mt-5 text-sm text-ink-muted">{num(colours.length)} colours in total — {colours.join(" · ")}</p>
      </section>

      {/* ---------- BEST SELLERS grid ---------- */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
          <div className="reveal flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-bold tracking-[0.3em] text-flame-600">ELEGANT COLLECTION</p>
              <h2 className="mt-3 font-display text-3xl font-black sm:text-5xl">New Collection — Best Panjabis</h2>
            </div>
            <Link href="/collection" className="btn-arrow btn-lift inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-flame-600">
              Full Collection
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
            </Link>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {best.map((p, i) => <ProductCard key={p.slug} product={p} index={i} />)}
          </div>
        </div>
      </section>

      {/* ---------- HOW TO ORDER timeline ---------- */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="reveal text-center">
          <p className="text-xs font-bold tracking-[0.3em] text-flame-600">HOW TO ORDER</p>
          <h2 className="mt-3 font-display text-3xl font-black sm:text-4xl">Ordering is easy — in 3 steps</h2>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {[
            { n: "01", t: "Pick your favourite", d: "Choose a panjabi from the collection — pick a colour and size." },
            { n: "02", t: "Add to cart", d: "At checkout, add your name, phone and address. The order is saved in this browser." },
            { n: "03", t: "Save your order ID", d: "Use the ID from your completed order to see its details on the Track page. Call the shop for the real price and delivery." },
          ].map((s) => (
            <div key={s.n} className="reveal card-lift relative rounded-[20px] border border-ink/10 bg-white p-8">
              <p className="text-outline font-display text-6xl font-black">{s.n}</p>
              <h3 className="mt-4 font-display text-2xl font-bold">{s.t}</h3>
              <p className="mt-2 leading-relaxed text-ink-muted">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- DARK WHOLESALE BAND + QUOTE ---------- */}
      <section className="bg-ink text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2">
          <div className="reveal">
            <p className="text-xs font-bold tracking-[0.3em] text-flame-400">WHOLESALE — FOR SHOP OWNERS</p>
            <h2 className="mt-4 font-display text-4xl font-black leading-tight sm:text-5xl">Wholesale Panjabi<br /><span className="text-gradient-anim">for shop owners.</span></h2>
            <p className="mt-5 max-w-lg leading-relaxed text-white/70">
              Order in bulk for your shop — premium fabric, Elegant Collection. Call the shop for wholesale prices and minimum order.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/wholesale" className="btn-lift btn-shine rounded-full bg-flame-600 px-8 py-4 font-bold transition-colors hover:bg-flame-500">Order Wholesale</Link>
              <a href={SITE.facebook} target="_blank" rel="noopener noreferrer" className="btn-lift rounded-full border border-white/30 px-8 py-4 font-bold transition-colors hover:bg-white hover:text-ink">Visit Facebook Page</a>
            </div>
          </div>
          <blockquote className="reveal-scale rounded-[28px] border border-white/10 bg-white/5 p-8 sm:p-12">
            <p className="font-display text-2xl font-bold leading-snug sm:text-3xl">
              &ldquo;Our premium panjabi blends desi heritage with modern fashion — it will set you apart at any cultural occasion.&rdquo;
            </p>
            <footer className="mt-6 text-sm text-white/60">— One Way, Elegant Collection</footer>
            <p className="mt-6 leading-relaxed text-white/70">
              Heritage meets modern fashion — that is One Way.
            </p>
          </blockquote>
        </div>
      </section>

      {/* ---------- VISIT / CTA ---------- */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="reveal rounded-[28px] border border-ink/10 bg-ivory-deep px-6 py-12 text-center sm:px-10">
          <h2 className="font-display text-3xl font-black sm:text-4xl">Want to see before you buy?</h2>
          <p className="mt-4 text-ink-muted">Visit the showroom — {SITE.address} · Phone: {SITE.phoneDisplay}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href={SITE.phoneHref} className="btn-lift btn-shine rounded-full bg-ink px-8 py-4 font-bold text-white transition-colors hover:bg-flame-600">Call: {SITE.phoneDisplay}</a>
            <Link href="/contact" className="btn-lift rounded-full border-2 border-ink px-8 py-4 font-bold transition-colors hover:bg-ink hover:text-white">Contact Page</Link>
          </div>
          <p className="mx-auto mt-6 max-w-xl text-xs leading-relaxed text-ink-muted">All prices on this site are demo prices — confirm the real price, delivery charge and cash on delivery with the shop.</p>
        </div>
      </section>
    </>
  );
}
