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
              <Image src="/logo.jpg" alt="One Way logo" fill className="object-cover" sizes="48px" />
            </span>
            <span>
              <span className="block font-display text-2xl font-black">ONE WAY</span>
              <span className="mt-0.5 block text-[11px] font-bold tracking-[0.28em] text-flame-400">PREMIUM PANJABI</span>
            </span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-white/70">
            Desi heritage meets modern fashion. Premium panjabi — retail and wholesale.
          </p>
          <p className="mt-3 text-sm text-white/70">{SITE.address}</p>
        </div>
        <div>
          <h3 className="font-display text-lg font-bold">Shop</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-white/70">
            <li><Link href="/collection" className="transition-colors hover:text-flame-400">All Panjabis</Link></li>
            <li><Link href="/wholesale" className="transition-colors hover:text-flame-400">Wholesale Order</Link></li>
            <li><Link href="/track" className="transition-colors hover:text-flame-400">Track Your Order</Link></li>
            <li><Link href="/delivery" className="transition-colors hover:text-flame-400">Delivery Information</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="font-display text-lg font-bold">Information</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-white/70">
            <li><Link href="/about" className="transition-colors hover:text-flame-400">About Us</Link></li>
            <li><Link href="/contact" className="transition-colors hover:text-flame-400">Contact</Link></li>
            <li><a href={SITE.facebook} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-flame-400">Facebook Page — {SITE.followers} followers</a></li>
            <li><a href={SITE.website} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-flame-400">onewaybd.com</a></li>
          </ul>
        </div>
        <div>
          <h3 className="font-display text-lg font-bold">Contact</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-white/70">
            <li>Phone: <a href={SITE.phoneHref} className="font-semibold text-flame-400">{SITE.phoneDisplay}</a></li>
            <li>{SITE.address}</li>
          </ul>
          <a href={SITE.phoneHref} className="btn-lift mt-5 inline-flex items-center gap-2 rounded-full bg-flame-600 px-5 py-2.5 text-sm font-bold transition-colors hover:bg-flame-500">
            Call: {SITE.phoneDisplay}
          </a>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-5 text-center text-xs leading-relaxed text-white/50">
        © 2026 One Way — Premium Panjabi, Fulbaria, Dhaka · All prices on this site are demo prices — confirm the real price with the shop.
      </div>
    </footer>
  );
}
