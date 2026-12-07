import Link from "next/link";
import { SITE } from "@/lib/site";

export default function DeliveryPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
      <p className="fade-in text-xs font-bold tracking-[0.3em] text-flame-600">DELIVERY INFORMATION</p>
      <h1 className="fade-in mt-3 font-display text-4xl font-black sm:text-5xl">Delivery Information</h1>

      <div className="mt-8 overflow-visible rounded-[20px] border-2 border-amber-400 bg-amber-50 p-6 sm:p-7">
        <h2 className="font-bold text-amber-800">Draft policy — please read</h2>
        <p className="mt-3 leading-relaxed text-amber-900">
          The information on this page is a draft. Delivery charge, cash on delivery and return rules have not been confirmed with the shop yet.
          Call the shop before ordering to confirm them.
        </p>
      </div>

      <div className="mt-10 space-y-6">
        <section className="reveal rounded-[20px] border border-ink/10 bg-white p-6 sm:p-8">
          <h2 className="font-display text-2xl font-bold">How to Order</h2>
          <ol className="mt-4 list-decimal space-y-2 pl-5 leading-relaxed text-ink-muted">
            <li>Pick a panjabi from the collection and add it to your cart.</li>
            <li>At checkout, add your name, phone and address.</li>
            <li>After ordering you will get an order ID — see the order details on the Track page.</li>
            <li>Call the shop for the real price, delivery charge and timing.</li>
          </ol>
        </section>

        <section className="reveal rounded-[20px] border border-ink/10 bg-white p-6 sm:p-8">
          <h2 className="font-display text-2xl font-bold">Delivery Charge</h2>
          <p className="mt-3 leading-relaxed text-ink-muted">
            The delivery charge has not been set yet. Charges inside and outside Dhaka may differ — call the shop when ordering.
          </p>
        </section>

        <section className="reveal rounded-[20px] border border-ink/10 bg-white p-6 sm:p-8">
          <h2 className="font-display text-2xl font-bold">Cash on Delivery</h2>
          <p className="mt-3 leading-relaxed text-ink-muted">
            It has not been confirmed whether cash on delivery is available. Ask the shop before ordering.
          </p>
        </section>

        <section className="reveal rounded-[20px] border border-ink/10 bg-white p-6 sm:p-8">
          <h2 className="font-display text-2xl font-bold">Returns &amp; Exchange</h2>
          <p className="mt-3 leading-relaxed text-ink-muted">
            Return or exchange rules have not been set yet. If you are unsure about size or colour, call the shop before ordering.
          </p>
        </section>

        <section className="reveal rounded-[20px] border border-ink/10 bg-white p-6 sm:p-8">
          <h2 className="font-display text-2xl font-bold">Collect from the Showroom</h2>
          <p className="mt-3 leading-relaxed text-ink-muted">
            Visit the showroom and buy in person — address: {SITE.address}. Phone: <a href={SITE.phoneHref} className="font-bold text-flame-600">{SITE.phoneDisplay}</a>.
          </p>
        </section>
      </div>

      <div className="mt-12 flex flex-wrap gap-3">
        <a href={SITE.phoneHref} className="btn-lift btn-shine rounded-full bg-flame-600 px-8 py-4 font-bold text-white transition-colors hover:bg-flame-500">
          Call the Shop
        </a>
        <Link href="/collection" className="btn-lift rounded-full border-2 border-ink px-8 py-4 font-bold transition-colors hover:bg-ink hover:text-white">View Collection</Link>
      </div>
    </div>
  );
}
