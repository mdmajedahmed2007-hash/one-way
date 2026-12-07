import Link from "next/link";
import Image from "next/image";
import { SITE } from "@/lib/site";

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div className="fade-in">
          <p className="text-xs font-bold tracking-[0.3em] text-flame-600">ওয়ান ওয়ে সম্পর্কে</p>
          <h1 className="mt-3 font-display text-4xl font-black leading-tight sm:text-6xl">ঐতিহ্য আর<br />আধুনিকতার <span className="text-gradient-anim">মেলবন্ধন।</span></h1>
          <p className="mt-6 text-lg leading-relaxed text-ink-muted">
            One Way — পুরুষদের প্রিমিয়াম পাঞ্জাবির ব্র্যান্ড। দেশি ঐতিহ্যের সাথে আধুনিক ফ্যাশন — এই এক লাইনেই আমাদের পরিচয়।
          </p>
          <p className="mt-4 leading-relaxed text-ink-muted">
            এলিগ্যান্ট কালেকশন — ট্রেন্ডি, সিম্পল ও ক্লাসি। নতুন কালেকশনে ১১টি কালার, উচ্চ মানের ফ্যাব্রিক, খুচরা ও পাইকারি — দুটোই।
          </p>
          <div className="mt-9 grid grid-cols-3 gap-4 text-center">
            {[
              { n: "৬৫ হাজার", l: "ফেসবুক ফলোয়ার" },
              { n: "১১", l: "কালার" },
              { n: "২", l: "খুচরা + পাইকারি" },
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
            <Image src="/banner.jpg" alt="One Way প্রিমিয়াম পাঞ্জাবি ব্যানার" width={1600} height={546} className="h-auto w-full" sizes="(max-width: 1024px) 100vw, 50vw" />
          </div>
          <div className="bg-ink px-6 py-5 text-white">
            <p className="font-display text-xl font-bold">এলিগ্যান্ট কালেকশন — নতুন কালেকশন</p>
            <p className="mt-1 text-sm text-white/70">ট্রেন্ডি | সিম্পল ও ক্লাসি</p>
          </div>
        </div>
      </div>

      <blockquote className="reveal mt-16 rounded-[28px] border border-ink/10 bg-ivory-deep px-6 py-12 text-center sm:px-12">
        <p className="mx-auto max-w-3xl font-display text-2xl font-bold leading-snug sm:text-3xl">
          &ldquo;আমাদের প্রিমিয়াম পাঞ্জাবি দেশি ঐতিহ্যের সাথে আধুনিক ফ্যাশনের মেলবন্ধন — যেকোনো সাংস্কৃতিক অনুষ্ঠানে আপনাকে আলাদা করে তুলবে।&rdquo;
        </p>
        <footer className="mt-5 text-sm font-semibold text-ink-muted">— One Way, প্রিমিয়াম পাঞ্জাবি</footer>
      </blockquote>

      <section className="mt-16 grid gap-6 md:grid-cols-3">
        {[
          { t: "প্রিমিয়াম ফ্যাব্রিক", d: "উচ্চ মানের ফ্যাব্রিক — আরাম আর স্থায়িত্ব, দুটোই।" },
          { t: "খুচরা + পাইকারি", d: "নিজের জন্য এক পিস, আবার দোকানের জন্য বাল্ক — দুটোই পাবেন।" },
          { t: "ফুলবাড়িয়া শোরুম", d: "শপ #৪০, ফুলবাড়িয়া, ঢাকা — সরাসরি এসে দেখে কিনতে পারেন।" },
        ].map((x, i) => (
          <div key={x.t} className="stagger card-lift rounded-[20px] border border-ink/10 bg-white p-8" style={{ animationDelay: `${i * 90}ms` }}>
            <h2 className="font-display text-2xl font-bold">{x.t}</h2>
            <p className="mt-3 leading-relaxed text-ink-muted">{x.d}</p>
          </div>
        ))}
      </section>

      <div className="mt-14 text-center">
        <Link href="/collection" className="btn-lift inline-block rounded-full bg-flame-600 px-8 py-4 font-bold text-white transition-colors hover:bg-flame-500">কালেকশন দেখুন →</Link>
        <p className="mt-5 text-sm text-ink-muted">
          ফেসবুক: <a href={SITE.facebook} target="_blank" rel="noopener noreferrer" className="font-bold text-flame-600">facebook.com/Onewaybdshop</a> · ফোন: <a href={SITE.phoneHref} className="font-bold text-flame-600">{SITE.phoneDisplay}</a>
        </p>
      </div>
    </div>
  );
}
