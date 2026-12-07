"use client";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Product, fmt, bn, SITE } from "@/lib/site";
import { useCart } from "./CartProvider";

export default function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);
  const quickAdd = () => {
    add(product.slug, "40", 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };
  return (
    <article
      className="stagger card-lift group overflow-hidden rounded-[20px] border border-ink/10 bg-white"
      style={{ animationDelay: `${Math.min(index, 5) * 70}ms` }}
    >
      <Link href={`/product/${product.slug}`} className="block" aria-label={`${product.name} পাঞ্জাবি`}>
        <div className="zoom-wrap relative mx-auto aspect-square w-full max-w-[360px] overflow-hidden bg-ivory-deep">
          <Image
            src={product.image}
            alt={`${product.name} — প্রিমিয়াম পাঞ্জাবি, এলিগ্যান্ট কালেকশন`}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 360px"
            loading={index < 4 ? "eager" : "lazy"}
          />
          {product.featured && (
            <span className="absolute left-3 top-3 rounded-full bg-ink px-3 py-1 text-[11px] font-bold tracking-wider text-white">বেস্টসেলার</span>
          )}
          <span className="absolute right-3 top-3 flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-bold shadow-sm">
            <span className="inline-block h-3 w-3 rounded-full border border-black/20" style={{ background: product.colourHex }} />
            {product.colour}
          </span>
        </div>
      </Link>
      <div className="p-5">
        <p className="text-[11px] font-bold tracking-[0.2em] text-flame-600">প্রিমিয়াম পাঞ্জাবি</p>
        <Link href={`/product/${product.slug}`}>
          <h3 className="mt-1.5 font-display text-xl font-bold leading-tight transition-colors hover:text-flame-600">{product.name}</h3>
        </Link>
        <p className="mt-1 text-sm text-ink-muted">এলিগ্যান্ট কালেকশন · সাইজ {bn("38")}–{bn("46")}</p>
        <div className="mt-4 flex items-end justify-between gap-2">
          <div>
            <p className="text-xl font-extrabold leading-none">{fmt(product.price)}</p>
            <p className="mt-1 text-[11px] font-semibold text-ink-muted">{SITE.demoNote}</p>
          </div>
          <button
            onClick={quickAdd}
            className={`btn-lift rounded-full px-4 py-2.5 text-sm font-bold text-white transition-colors ${added ? "bg-green-600" : "bg-ink hover:bg-flame-600"}`}
          >
            {added ? "✓ কার্টে যোগ হয়েছে" : "কার্টে যোগ করুন"}
          </button>
        </div>
      </div>
    </article>
  );
}
