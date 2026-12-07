import Link from "next/link";
import Image from "next/image";
import { SITE } from "@/lib/site";

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div className="fade-in">
          <p className="text-xs font-bold tracking-[0.3em] text-flame-600">ABOUT ONE WAY</p>
          <h1 className="mt-3 font-display text-4xl font-black leading-tight sm:text-6xl">Heritage and<br />modernity, <span className="text-gradient-anim">blended.</span></h1>
          <p className="mt-6 text-lg leading-relaxed text-ink-muted">
            One Way — a premium men&apos;s panjabi brand. Desi heritage meets modern fashion — that is who we are, in one line.
          </p>
          <p className="mt-4 leading-relaxed text-ink-muted">
            Elegant Collection — trendy, simple &amp; classy. The new collection has 11 colours, high-quality fabric, retail and wholesale — both.
          </p>
          <div className="mt-9 grid grid-cols-3 gap-4 text-center">
            {[
              { n: "65K", l: "Facebook followers" },
              { n: "11", l: "Colours" },
              { n: "2", l: "Retail + Wholesale" },
            ].map((s) => (
              <div key={s.l} className="rounded-[20px] border border-ink/10 bg-white px-2 py-5">
                <p className="text-gradient-anim font-display text-3xl font-black sm:text-4xl">{s.n}</p>
                <p className="mt-1 text-xs font-semibold text-ink-muted sm:text-sm">{s.l}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="reveal overflow-hidden rounded-[28px] shadow-2xl shadow-ink/20">
          <div className="zoom-wrap">
            <Image src="/banner.jpg" alt="One Way premium panjabi banner" width={1600} height={546} className="h-auto w-full" sizes="(max-width: 1024px) 100vw, 50vw" />
          </div>
          <div className="bg-ink px-6 py-5 text-white">
            <p className="font-display text-xl font-bold">Elegant Collection — New Collection</p>
            <p className="mt-1 text-sm text-white/70">Trendy | Simple &amp; Classy</p>
          </div>
        </div>
      </div>

      <blockquote className="reveal-scale mt-16 rounded-[28px] border border-ink/10 bg-ivory-deep px-6 py-12 text-center sm:px-12">
        <p className="mx-auto max-w-3xl font-display text-2xl font-bold leading-snug sm:text-3xl">
          &ldquo;Our premium panjabi blends desi heritage with modern fashion — it will set you apart at any cultural occasion.&rdquo;
        </p>
        <footer className="mt-5 text-sm font-semibold text-ink-muted">— One Way, Premium Panjabi</footer>
      </blockquote>

      <section className="mt-16 grid gap-6 md:grid-cols-3">
        {[
          { t: "Premium Fabric", d: "High-quality fabric — comfort and durability, both." },
          { t: "Retail + Wholesale", d: "One piece for yourself, or bulk for your shop — get both." },
          { t: "Fulbaria Showroom", d: "Shop #40, Fulbaria, Dhaka — visit and buy in person." },
        ].map((x, i) => (
          <div key={x.t} className="stagger card-lift rounded-[20px] border border-ink/10 bg-white p-8" style={{ animationDelay: `${i * 90}ms` }}>
            <h2 className="font-display text-2xl font-bold">{x.t}</h2>
            <p className="mt-3 leading-relaxed text-ink-muted">{x.d}</p>
          </div>
        ))}
      </section>

      <div className="mt-14 text-center">
        <Link href="/collection" className="btn-lift btn-shine inline-block rounded-full bg-flame-600 px-8 py-4 font-bold text-white transition-colors hover:bg-flame-500">View Collection →</Link>
        <p className="mt-5 text-sm text-ink-muted">
          Facebook: <a href={SITE.facebook} target="_blank" rel="noopener noreferrer" className="font-bold text-flame-600">facebook.com/Onewaybdshop</a> · Phone: <a href={SITE.phoneHref} className="font-bold text-flame-600">{SITE.phoneDisplay}</a>
        </p>
      </div>
    </div>
  );
}
