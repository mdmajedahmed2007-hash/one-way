import Link from "next/link";
import Image from "next/image";
import { SITE } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <span className="relative block h-12 w-12 overflow-hidden rounded-full bg-black ring-2 ring-flame-500/70">
              <Image src="/logo.jpg" alt="One Way লোগো" fill className="object-cover" sizes="48px" />
            </span>
            <span>
              <span className="block font-display text-2xl font-black">ONE WAY</span>
              <span className="mt-0.5 block text-[11px] font-bold tracking-[0.28em] text-flame-400">প্রিমিয়াম পাঞ্জাবি</span>
            </span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-white/70">
            দেশি ঐতিহ্যের সাথে আধুনিক ফ্যাশন। প্রিমিয়াম পাঞ্জাবি — খুচরা ও পাইকারি।
          </p>
          <p className="mt-3 text-sm text-white/70">{SITE.address}</p>
        </div>
        <div>
          <h3 className="font-display text-lg font-bold">কেনাকাটা</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-white/70">
            <li><Link href="/collection" className="transition-colors hover:text-flame-400">সব পাঞ্জাবি</Link></li>
            <li><Link href="/wholesale" className="transition-colors hover:text-flame-400">পাইকারি অর্ডার</Link></li>
            <li><Link href="/track" className="transition-colors hover:text-flame-400">অর্ডার ট্র্যাক করুন</Link></li>
            <li><Link href="/delivery" className="transition-colors hover:text-flame-400">ডেলিভারি তথ্য</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="font-display text-lg font-bold">তথ্য</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-white/70">
            <li><Link href="/about" className="transition-colors hover:text-flame-400">আমাদের সম্পর্কে</Link></li>
            <li><Link href="/contact" className="transition-colors hover:text-flame-400">যোগাযোগ</Link></li>
            <li><a href={SITE.facebook} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-flame-400">ফেসবুক পেজ — {SITE.followers} ফলোয়ার</a></li>
            <li><a href={SITE.website} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-flame-400">onewaybd.com</a></li>
          </ul>
        </div>
        <div>
          <h3 className="font-display text-lg font-bold">যোগাযোগ</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-white/70">
            <li>ফোন: <a href={SITE.phoneHref} className="font-semibold text-flame-400">{SITE.phoneDisplay}</a></li>
            <li>{SITE.address}</li>
          </ul>
          <a href={SITE.phoneHref} className="btn-lift mt-5 inline-flex items-center gap-2 rounded-full bg-flame-600 px-5 py-2.5 text-sm font-bold transition-colors hover:bg-flame-500">
            কল করুন: {SITE.phoneDisplay}
          </a>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-5 text-center text-xs leading-relaxed text-white/50">
        © ২০২৬ One Way — প্রিমিয়াম পাঞ্জাবি, ফুলবাড়িয়া, ঢাকা · এই সাইটের সব মূল্য ডেমো মূল্য — আসল মূল্য দোকান থেকে কনফার্ম করতে হবে।
      </div>
    </footer>
  );
}
