export default function Marquee({ items, dark = false }: { items: string[]; dark?: boolean }) {
  const row = [...items, ...items];
  return (
    <div className={`overflow-hidden py-3.5 ${dark ? "bg-ink text-white" : "bg-flame-600 text-white"}`} aria-hidden="true">
      <div className="flex w-max animate-marquee items-center gap-0 whitespace-nowrap">
        {[0, 1].map((half) => (
          <span key={half} className="flex items-center">
            {row.map((t, i) => (
              <span key={`${half}-${i}`} className="flex items-center font-display text-lg sm:text-xl font-bold tracking-wide">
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
