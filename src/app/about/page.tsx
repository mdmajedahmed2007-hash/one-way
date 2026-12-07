import Link from "next/link";
import Image from "next/image";
import { SITE } from "@/lib/site";

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10 sm:py-14">
      <div className="grid gap-10 lg:grid-cols-2 items-center">
        <div>
          <p className="text-xs font-bold tracking-[0.3em] text-flame-600">ABOUT ONE WAY</p>
          <h1 className="mt-2 font-display text-4xl sm:text-6xl font-black leading-tight">ঐতিহ্য আর<br />আধুনিকতার <span className="text-gradient-anim">মেলবন্ধন।</span></h1>
          <p className="mt-5 text-lg leading-relaxed text-ink-muted">
            One Way — পুরুষদের প্রিমিয়াম পাঞ্জাবির ব্র্যান্ড। Desi heritage with contemporary fashion — এই এক লাইনেই আমাদের পরিচয়।
          </p>
          <p className="mt-4 font-bangla leading-relaxed text-ink-muted">
            Elegant Collection — Trendy, Simple &amp; Classy। ঈদ ২০২৬ কালেকশনে ১১টি কালার, উচ্চ মানের ফ্যাব্রিক, খুচরা ও পাইকারি — দুটোই।
          </p>
          <div className="mt-8 grid grid-cols-3 gap-4 text-center">
            {[
              { n: "65K", l: "Facebook ফলোয়ার" },
              { n: "11", l: "কালার" },
              { n: "2", l: "খুচরা + পাইকারি" },
            ].map((s) => (
              <div key={s.l} className="rounded-2xl border border-ink/10 bg-white px-2 py-4">
                <p className="font-display text-3xl sm:text-4xl font-black text-gradient-anim">{s.n}</p>
                <p className="mt-1 font-bangla text-xs sm:text-sm font-semibold text-ink-muted">{s.l}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="overflow-hidden rounded-3xl shadow-2xl shadow-ink/20">
          <Image src="/banner.jpg" alt="One Way Premium Panjabi banner" width={1600} height={546} className="w-full h-auto" sizes="(max-width: 1024px) 100vw, 50vw" />
          <div className="bg-ink px-6 py-5 text-white">
            <p className="font-display text-xl font-bold">Elegant Collection — Eid 2026</p>
            <p className="mt-1 font-bangla text-sm text-white/70">Trendy | Simple &amp; Classy</p>
          </div>
        </div>
      </div>

      <blockquote className="mt-14 rounded-3xl bg-ivory-deep border border-ink/10 px-6 py-10 sm:px-12 text-center">
        <p className="font-display text-2xl sm:text-3xl font-bold leading-snug">
          &ldquo;Our Premium Punjabi kinds desi heritage with contemporary fashion — allowing you to stand out at any cultural event.&rdquo;
        </p>
        <footer className="mt-4 text-sm font-semibold text-ink-muted">— One Way, Premium Panjabi</footer>
      </blockquote>

      <section className="mt-14 grid gap-6 md:grid-cols-3">
        {[
          { t: "প্রিমিয়াম ফ্যাব্রিক", d: "উচ্চ মানের ফ্যাব্রিক — আরাম আর স্থায়িত্ব, দুটোই।" },
          { t: "খুচরা + পাইকারি", d: "নিজের জন্য এক পিস, আবার দোকানের জন্য বাল্ক — দুটোই পাবেন।" },
          { t: "ফুলবাড়িয়া শোরুম", d: "Shop #40, Fulbaria, Dhaka — সরাসরি এসে দেখে কিনতে পারেন।" },
        ].map((x) => (
          <div key={x.t} className="rounded-2xl border border-ink/10 bg-white p-7">
            <h2 className="font-display text-2xl font-bold">{x.t}</h2>
            <p className="mt-2 font-bangla leading-relaxed text-ink-muted">{x.d}</p>
          </div>
        ))}
      </section>

      <div className="mt-12 text-center">
        <Link href="/collection" className="inline-block rounded-full bg-flame-600 px-8 py-4 font-bold text-white hover:bg-flame-500 transition-colors">কালেকশন দেখুন →</Link>
        <p className="mt-4 text-sm text-ink-muted">
          Facebook: <a href={SITE.facebook} target="_blank" rel="noopener noreferrer" className="font-bold text-flame-600">facebook.com/Onewaybdshop</a> · ফোন: {SITE.phoneDisplay}
        </p>
      </div>
    </div>
  );
}
