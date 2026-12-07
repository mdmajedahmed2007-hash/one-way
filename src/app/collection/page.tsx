"use client";
import { useMemo, useState } from "react";
import ProductCard from "@/components/ProductCard";
import { PRODUCTS, SITE, bn } from "@/lib/site";

type Sort = "featured" | "price-asc" | "price-desc" | "name";

export default function CollectionPage() {
  const [colour, setColour] = useState("all");
  const [sort, setSort] = useState<Sort>("featured");
  const [query, setQuery] = useState("");

  const colours = useMemo(() => [...new Set(PRODUCTS.map((p) => p.colour))], []);
  const list = useMemo(() => {
    let l = [...PRODUCTS];
    if (colour !== "all") l = l.filter((p) => p.colour === colour);
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      l = l.filter((p) => p.name.toLowerCase().includes(q) || p.colour.toLowerCase().includes(q) || p.slug.includes(q));
    }
    if (sort === "price-asc") l.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") l.sort((a, b) => b.price - a.price);
    if (sort === "name") l.sort((a, b) => a.name.localeCompare(b.name, "bn"));
    return l;
  }, [colour, sort, query]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14">
      <p className="fade-in text-xs font-bold tracking-[0.3em] text-flame-600">নতুন কালেকশন · এলিগ্যান্ট কালেকশন</p>
      <h1 className="fade-in mt-3 font-display text-4xl font-black sm:text-6xl">পুরো কালেকশন</h1>
      <p className="fade-in mt-4 max-w-2xl leading-relaxed text-ink-muted">
        {bn(PRODUCTS.length)}টি প্রিমিয়াম পাঞ্জাবি — রঙ, মূল্য বা নাম দিয়ে খুঁজুন। সব মূল্য {SITE.demoNote} — আসল মূল্য দোকান থেকে কনফার্ম করতে হবে।
      </p>

      <div className="mt-10 flex flex-col gap-4 rounded-[20px] border border-ink/10 bg-white p-4 sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="খুঁজুন — যেমন: নেভি, প্লাম, অলিভ…"
            className="flex-1 rounded-full border border-ink/15 px-5 py-3 text-[15px] transition-shadow"
            aria-label="পাঞ্জাবি খুঁজুন"
          />
          <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="chip rounded-full border border-ink/15 bg-white px-5 py-3 text-[15px] font-semibold" aria-label="সাজান">
            <option value="featured">সাজানো: ফিচার্ড</option>
            <option value="price-asc">মূল্য: কম → বেশি</option>
            <option value="price-desc">মূল্য: বেশি → কম</option>
            <option value="name">নাম: অ → হ</option>
          </select>
        </div>
        <div className="flex flex-wrap gap-2">
          <button onClick={() => setColour("all")} className={`chip rounded-full px-4 py-2 text-sm font-bold ${colour === "all" ? "bg-ink text-white shadow-lg" : "bg-ivory-deep hover:bg-ivory-deep/70"}`}>সব কালার</button>
          {colours.map((c) => {
            const p = PRODUCTS.find((x) => x.colour === c)!;
            return (
              <button key={c} onClick={() => setColour(c)} className={`chip flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold ${colour === c ? "bg-ink text-white shadow-lg" : "bg-ivory-deep hover:bg-ivory-deep/70"}`}>
                <span className="inline-block h-3.5 w-3.5 rounded-full border border-black/20" style={{ background: p.colourHex }} />
                {c}
              </button>
            );
          })}
        </div>
      </div>

      <p className="mt-8 text-sm font-semibold text-ink-muted">{bn(list.length)}টি পাঞ্জাবি পাওয়া গেছে</p>
      {list.length === 0 ? (
        <div className="fade-in mt-6 rounded-[20px] border border-ink/10 bg-white p-10 text-center">
          <p className="font-display text-2xl font-bold">কিছু পাওয়া যায়নি</p>
          <p className="mt-2 text-ink-muted">অন্য রঙ বা নাম দিয়ে খুঁজে দেখুন।</p>
          <button onClick={() => { setQuery(""); setColour("all"); }} className="btn-lift mt-6 rounded-full bg-ink px-6 py-3 text-sm font-bold text-white">ফিল্টার পরিষ্কার করুন</button>
        </div>
      ) : (
        <div className="mt-5 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {list.map((p, i) => <ProductCard key={p.slug} product={p} index={i} />)}
        </div>
      )}
    </div>
  );
}
