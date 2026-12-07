"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Product, SIZES, fmt, num, SITE } from "@/lib/site";
import { useCart } from "@/components/CartProvider";
import ProductCard from "@/components/ProductCard";

export default function ProductDetail({ product, related }: { product: Product; related: Product[] }) {
  const { add } = useCart();
  const [size, setSize] = useState("40");
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const addToCart = () => {
    add(product.slug, size, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14">
      <nav className="fade-in text-sm text-ink-muted" aria-label="Breadcrumb">
        <Link href="/" className="transition-colors hover:text-flame-600">Home</Link> <span className="mx-1">/</span>
        <Link href="/collection" className="transition-colors hover:text-flame-600">Collection</Link> <span className="mx-1">/</span>
        <span className="font-semibold text-ink">{product.name}</span>
      </nav>

      <div className="mt-8 grid gap-12 lg:grid-cols-2">
        <div className="rise rise-1 mx-auto w-full max-w-[440px]">
          <div className="zoom-wrap overflow-hidden rounded-[28px] border border-ink/10 bg-white shadow-xl shadow-ink/10">
            <Image src={product.image} alt={`${product.name} — Premium Panjabi`} width={product.featured ? 1641 : 206} height={product.featured ? 2048 : 206} className="h-auto w-full" priority sizes="(max-width: 1024px) 90vw, 440px" />
          </div>
          <p className="mt-4 text-center text-xs font-semibold tracking-wide text-ink-muted">Elegant Collection · Premium Panjabi</p>
        </div>

        <div className="rise rise-2">
          <p className="text-xs font-bold tracking-[0.3em] text-flame-600">PREMIUM PANJABI · ELEGANT COLLECTION</p>
          <h1 className="mt-3 font-display text-4xl font-black leading-tight sm:text-5xl">{product.name}</h1>
          <p className="mt-3 text-lg text-ink-muted">Colour: {product.colour} · New Collection</p>
          <div className="mt-6 flex flex-wrap items-baseline gap-3">
            <span className="font-display text-4xl font-black sm:text-5xl">{fmt(product.price)}</span>
            <span className="rounded-full bg-gold/20 px-3 py-1 text-xs font-bold text-flame-700">{SITE.demoNote}</span>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-ink-muted">
            Confirm the real price with the shop — this price is for demo only.
          </p>

          <div className="mt-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-bold">Choose a size</p>
              <span className="text-xs text-ink-muted">Demo sizes (only size 40 was seen on a label)</span>
            </div>
            <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Size">
              {SIZES.map((s) => (
                <button key={s} onClick={() => setSize(s)} aria-pressed={size === s}
                  className={`chip h-12 min-w-12 rounded-xl border-2 px-4 font-bold ${size === s ? "border-flame-600 bg-flame-600 text-white shadow-lg shadow-flame-600/30" : "border-ink/15 bg-white hover:border-ink"}`}>
                  {num(s)}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <p className="font-bold">Quantity</p>
            <div className="flex items-center rounded-full border border-ink/15 bg-white">
              <button onClick={() => setQty(Math.max(1, qty - 1))} className="chip px-4 py-2.5 text-xl font-bold" aria-label="Decrease quantity">−</button>
              <span className="w-8 text-center font-bold">{num(qty)}</span>
              <button onClick={() => setQty(Math.min(20, qty + 1))} className="chip px-4 py-2.5 text-xl font-bold" aria-label="Increase quantity">+</button>
            </div>
            <p className="font-bold">Total: {fmt(product.price * qty)}</p>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button onClick={addToCart} className={`btn-lift btn-shine flex-1 whitespace-nowrap rounded-full py-4 text-base font-bold text-white transition-colors ${added ? "bg-green-600" : "bg-ink hover:bg-flame-600"}`}>
              {added ? "✓ Added to Cart" : "Add to Cart"}
            </button>
            <Link href="/cart" className="btn-lift flex-1 rounded-full border-2 border-ink py-4 text-center text-base font-bold transition-colors hover:bg-ink hover:text-white">View Cart</Link>
          </div>

          <div className="mt-8 grid grid-cols-3 gap-3 text-center">
            {[
              { t: "Premium Fabric", d: "High-quality fabric" },
              { t: "Wholesale", d: "Wholesale available" },
              { t: "Fulbaria", d: "Shop #40, Dhaka" },
            ].map((x) => (
              <div key={x.t} className="rounded-2xl border border-ink/10 bg-white px-2 py-4">
                <p className="text-xs font-bold sm:text-sm">{x.t}</p>
                <p className="mt-1 text-[11px] text-ink-muted sm:text-xs">{x.d}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-3xl border border-ink/10 bg-ivory-deep p-6">
            <h2 className="font-display text-xl font-bold">How to order?</h2>
            <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-ink-muted">
              <li>Pick a size and quantity, then add to cart.</li>
              <li>At checkout, add your name, phone and address.</li>
              <li>Save your order ID after ordering — see the order details on the Track page.</li>
            </ol>
            <p className="mt-4 text-sm font-semibold leading-relaxed text-flame-700">Delivery charge &amp; cash on delivery — call the shop to confirm: {SITE.phoneDisplay}</p>
          </div>
        </div>
      </div>

      {/* Sticky mobile add-to-cart bar */}
      <div className="slide-up-bar fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-3 border-t border-ink/10 bg-white/95 px-4 py-3 backdrop-blur lg:hidden">
        <div>
          <p className="font-extrabold leading-none">{fmt(product.price)}</p>
          <p className="mt-1 text-[11px] text-ink-muted">{product.name} · Size {num(size)}</p>
        </div>
        <button onClick={addToCart} className={`btn-lift shrink-0 whitespace-nowrap rounded-full px-6 py-3 text-sm font-bold text-white ${added ? "bg-green-600" : "bg-flame-600"}`}>
          {added ? "✓ Added" : "Add to Cart"}
        </button>
      </div>

      <section className="mt-16 pb-16 lg:pb-0">
        <h2 className="reveal font-display text-3xl font-black">You may also like</h2>
        <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {related.map((p, i) => <ProductCard key={p.slug} product={p} index={i} />)}
        </div>
      </section>
    </div>
  );
}
