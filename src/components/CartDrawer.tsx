"use client";
import Link from "next/link";
import Image from "next/image";
import { useCart } from "./CartProvider";
import { getProduct, fmt, num, SITE } from "@/lib/site";

/** Slide-in mini cart drawer — transform-only motion, always mounted so the
    slide transition runs both ways. Content is never hidden from view. */
export default function CartDrawer() {
  const { items, drawerOpen, closeDrawer, setQty, remove } = useCart();
  const lines = items.map((it) => ({ ...it, product: getProduct(it.slug)! })).filter((l) => l.product);
  const total = lines.reduce((s, l) => s + l.product.price * l.qty, 0);

  return (
    <>
      <div
        aria-hidden="true"
        onClick={closeDrawer}
        className={`drawer-overlay fixed inset-0 z-[60] bg-ink/60 backdrop-blur-[2px] ${drawerOpen ? "opacity-100" : "pointer-events-none opacity-0"}`}
      />
      <aside
        aria-label="Cart"
        aria-hidden={!drawerOpen}
        className={`drawer-panel fixed inset-y-0 right-0 z-[70] flex w-full max-w-md flex-col bg-white shadow-2xl ${drawerOpen ? "translate-x-0" : "translate-x-full pointer-events-none"}`}
      >
        <div className="flex items-center justify-between border-b border-ink/10 px-6 py-5">
          <h2 className="font-display text-2xl font-black">Your Cart <span className="text-flame-600">({num(lines.reduce((s, l) => s + l.qty, 0))})</span></h2>
          <button onClick={closeDrawer} className="chip rounded-full border border-ink/15 p-2.5 font-bold" aria-label="Close cart">✕</button>
        </div>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
            <p className="text-6xl">🛍️</p>
            <p className="mt-4 font-display text-2xl font-bold">Cart is empty</p>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">No panjabi added yet. Pick one from the collection.</p>
            <Link href="/collection" onClick={closeDrawer} className="btn-lift btn-shine mt-6 rounded-full bg-flame-600 px-8 py-3.5 font-bold text-white">View Collection</Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 space-y-4 overflow-y-auto px-6 py-5">
              {lines.map((l) => (
                <li key={`${l.slug}-${l.size}`} className="fade-in flex gap-4 rounded-2xl border border-ink/10 bg-ivory p-3">
                  <Link href={`/product/${l.slug}`} onClick={closeDrawer} className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-ivory-deep">
                    <Image src={l.product.image} alt={l.product.name} fill className="object-cover" sizes="80px" />
                  </Link>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="truncate font-bold">{l.product.name}</p>
                        <p className="text-xs text-ink-muted">{l.product.colour} · Size {num(l.size)}</p>
                      </div>
                      <button onClick={() => remove(l.slug, l.size)} className="shrink-0 text-xs font-bold text-red-600 hover:text-red-700" aria-label="Remove">Remove ✕</button>
                    </div>
                    <div className="mt-2 flex items-center justify-between gap-2">
                      <span className="flex items-center rounded-full border border-ink/15 bg-white">
                        <button onClick={() => setQty(l.slug, l.size, l.qty - 1)} className="px-3 py-1.5 text-base font-bold" aria-label="Decrease quantity">−</button>
                        <span className="w-6 text-center text-sm font-bold">{num(l.qty)}</span>
                        <button onClick={() => setQty(l.slug, l.size, l.qty + 1)} className="px-3 py-1.5 text-base font-bold" aria-label="Increase quantity">+</button>
                      </span>
                      <span className="font-extrabold">{fmt(l.product.price * l.qty)}</span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <div className="border-t border-ink/10 px-6 py-5">
              <div className="flex justify-between text-lg">
                <span className="font-bold">Total ({SITE.demoNote})</span>
                <span className="font-extrabold">{fmt(total)}</span>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-ink-muted">Delivery charge is not added yet — call the shop to confirm.</p>
              <Link href="/checkout" onClick={closeDrawer} className="btn-lift btn-shine mt-4 block rounded-full bg-flame-600 py-4 text-center font-bold text-white">Checkout →</Link>
              <Link href="/cart" onClick={closeDrawer} className="mt-3 block text-center text-sm font-bold text-ink-muted hover:text-flame-600">View cart page</Link>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
