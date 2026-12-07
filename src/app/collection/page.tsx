"use client";
import { useMemo, useState } from "react";
import ProductCard from "@/components/ProductCard";
import { PRODUCTS, SITE } from "@/lib/site";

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
      l = l.filter((p) => p.name.toLowerCase().includes(q) || p.colour.toLowerCase().includes(q));
    }
    if (sort === "price-asc") l.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") l.sort((a, b) => b.price - a.price);
    if (sort === "name") l.sort((a, b) => a.name.localeCompare(b.name));
    return l;
  }, [colour, sort, query]);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10 sm:py-14">
      <p className="text-xs font-bold tracking-[0.3em] text-flame-600">EID 2026 · ELEGANT COLLECTION</p>
      <h1 className="mt-2 font-display text-4xl sm:text-6xl font-black">পুরো কালেকশন</h1>
      <p className="mt-3 max-w-2xl text-ink-muted leading-relaxed">
        {PRODUCTS.length}টি প্রিমিয়াম পাঞ্জাবি — রঙ, মূল্য বা নাম দিয়ে খুঁজুন। সব মূল্য {SITE.demoNote} — আসল মূল্য দোকান থেকে কনফার্ম করতে হবে।
      </p>

      <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-ink/10 bg-white p-4 sm:p-5">
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="খুঁজুন — যেমন: Navy, Plum, Olive…"
            className="flex-1 rounded-full border border-ink/15 px-5 py-3 text-[15px]"
            aria-label="Search panjabi"
          />
          <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="rounded-full border border-ink/15 bg-white px-5 py-3 text-[15px] font-semibold" aria-label="Sort">
            <option value="featured">সাজানো: ফিচার্ড</option>
            <option value="price-asc">মূল্য: কম → বেশি</option>
            <option value="price-desc">মূল্য: বেশি → কম</option>
            <option value="name">নাম: A → Z</option>
          </select>
        </div>
        <div className="flex flex-wrap gap-2">
          <button onClick={() => setColour("all")} className={`rounded-full px-4 py-2 text-sm font-bold transition-colors ${colour === "all" ? "bg-ink text-white" : "bg-ivory-deep hover:bg-ivory-deep/70"}`}>সব কালার</button>
          {colours.map((c) => {
            const p = PRODUCTS.find((x) => x.colour === c)!;
            return (
              <button key={c} onClick={() => setColour(c)} className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold transition-colors ${colour === c ? "bg-ink text-white" : "bg-ivory-deep hover:bg-ivory-deep/70"}`}>
                <span className="inline-block h-3.5 w-3.5 rounded-full border border-black/20" style={{ background: p.colourHex }} />
                {c}
              </button>
            );
          })}
        </div>
      </div>

      <p className="mt-6 text-sm font-semibold text-ink-muted">{list.length}টি পাঞ্জাবি পাওয়া গেছে</p>
      {list.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-ink/10 bg-white p-10 text-center">
          <p className="font-display text-2xl font-bold">কিছু পাওয়া যায়নি</p>
          <p className="mt-2 text-ink-muted">অন্য রঙ বা নাম দিয়ে খুঁজে দেখুন।</p>
          <button onClick={() => { setQuery(""); setColour("all"); }} className="mt-5 rounded-full bg-ink px-6 py-3 text-sm font-bold text-white">ফিল্টার পরিষ্কার করুন</button>
        </div>
      ) : (
        <div className="mt-4 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {list.map((p, i) => <ProductCard key={p.slug} product={p} index={i} />)}
        </div>
      )}
    </div>
  );
}
