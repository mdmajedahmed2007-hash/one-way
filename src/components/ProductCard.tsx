"use client";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Product, fmt, SITE } from "@/lib/site";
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
    <article className="card-lift group overflow-hidden rounded-2xl border border-ink/10 bg-white">
      <Link href={`/product/${product.slug}`} className="block" aria-label={`${product.name} panjabi`}>
        <div className="relative mx-auto w-full max-w-[360px] aspect-square overflow-hidden bg-ivory-deep">
          <Image
            src={product.image}
            alt={`${product.name} — Premium Panjabi, Elegant Collection`}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 360px"
            loading={index < 4 ? "eager" : "lazy"}
          />
          {product.featured && (
            <span className="absolute left-3 top-3 rounded-full bg-ink px-3 py-1 text-[11px] font-bold tracking-wider text-white">BESTSELLER · HIGH-RES</span>
          )}
          <span className="absolute right-3 top-3 flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-bold">
            <span className="inline-block h-3 w-3 rounded-full border border-black/20" style={{ background: product.colourHex }} />
            {product.colour}
          </span>
        </div>
      </Link>
      <div className="p-4">
        <p className="text-[11px] font-bold tracking-[0.2em] text-flame-600">PREMIUM PANJABI</p>
        <Link href={`/product/${product.slug}`}>
          <h3 className="mt-1 font-display text-xl font-bold leading-tight hover:text-flame-600 transition-colors">{product.name}</h3>
        </Link>
        <p className="mt-0.5 text-sm text-ink-muted">Elegant Collection · সাইজ ৩৮–৪৬</p>
        <div className="mt-3 flex items-end justify-between gap-2">
          <div>
            <p className="text-lg font-extrabold">{fmt(product.price)}</p>
            <p className="text-[11px] font-semibold text-ink-muted">{SITE.demoNote}</p>
          </div>
          <button
            onClick={quickAdd}
            className={`rounded-full px-4 py-2.5 text-sm font-bold text-white transition-colors ${added ? "bg-green-600" : "bg-ink hover:bg-flame-600"}`}
          >
            {added ? "✓ কার্টে যোগ হয়েছে" : "কার্টে যোগ করুন"}
          </button>
        </div>
      </div>
    </article>
  );
}
