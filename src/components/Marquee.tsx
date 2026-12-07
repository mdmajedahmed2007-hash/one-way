export default function Marquee({ items, dark = false }: { items: string[]; dark?: boolean }) {
  const row = [...items, ...items];
  return (
    <div className={`overflow-hidden py-3.5 ${dark ? "bg-ink text-white" : "bg-flame-600 text-white"}`} aria-hidden="true">
      <div className="marquee-track flex w-max animate-marquee items-center gap-0 whitespace-nowrap">
        {[0, 1].map((half) => (
          <span key={half} className="flex items-center">
            {row.map((t, i) => (
              <span key={`${half}-${i}`} className="flex items-center text-lg font-bold tracking-wide sm:text-xl">
                <span className="px-5">{t}</span>
                <span className="text-gold">✦</span>
              </span>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
}
