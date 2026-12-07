"use client";
import { useMemo, useState } from "react";
import ProductCard from "@/components/ProductCard";
import { PRODUCTS, SITE, num } from "@/lib/site";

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
    if (sort === "name") l.sort((a, b) => a.name.localeCompare(b.name, "en"));
    return l;
  }, [colour, sort, query]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14">
      <p className="fade-in text-xs font-bold tracking-[0.3em] text-flame-600">NEW COLLECTION · ELEGANT COLLECTION</p>
      <h1 className="fade-in mt-3 font-display text-4xl font-black sm:text-6xl">Full Collection</h1>
      <p className="fade-in mt-4 max-w-2xl leading-relaxed text-ink-muted">
        {num(PRODUCTS.length)} premium panjabis — search by colour, price or name. All prices are {SITE.demoNote} — confirm the real price with the shop.
      </p>

      <div className="mt-10 flex flex-col gap-4 rounded-[20px] border border-ink/10 bg-white p-4 sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search — e.g. Navy, Plum, Olive…"
            className="flex-1 rounded-full border border-ink/15 px-5 py-3 text-[15px] transition-shadow"
            aria-label="Search panjabis"
          />
          <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="chip rounded-full border border-ink/15 bg-white px-5 py-3 text-[15px] font-semibold" aria-label="Sort">
            <option value="featured">Sort: Featured</option>
            <option value="price-asc">Price: Low → High</option>
            <option value="price-desc">Price: High → Low</option>
            <option value="name">Name: A → Z</option>
          </select>
        </div>
        <div className="flex flex-wrap gap-2">
          <button onClick={() => setColour("all")} className={`chip rounded-full px-4 py-2 text-sm font-bold ${colour === "all" ? "bg-ink text-white shadow-lg" : "bg-ivory-deep hover:bg-ivory-deep/70"}`}>All Colours</button>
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

      <p className="mt-8 text-sm font-semibold text-ink-muted">{num(list.length)} panjabis found</p>
      {list.length === 0 ? (
        <div className="fade-in mt-6 rounded-[20px] border border-ink/10 bg-white p-10 text-center">
          <p className="font-display text-2xl font-bold">Nothing found</p>
          <p className="mt-2 text-ink-muted">Try another colour or name.</p>
          <button onClick={() => { setQuery(""); setColour("all"); }} className="btn-lift mt-6 rounded-full bg-ink px-6 py-3 text-sm font-bold text-white">Clear filters</button>
        </div>
      ) : (
        <div className="mt-5 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {list.map((p, i) => <ProductCard key={p.slug} product={p} index={i} />)}
        </div>
      )}
    </div>
  );
}
