const items = [
  "House Roasted",
  "Once Tasted Never Wasted",
  "Open 11am - 10pm",
  "Crafted with Soul",
];

export function Marquee() {
  return (
    <section className="relative bg-foreground text-background py-8 overflow-hidden border-y border-foreground">
      <div className="flex gap-16 whitespace-nowrap marquee">
        {[...items, ...items, ...items, ...items].map((t, i) => (
          <span key={i} className="font-display text-4xl md:text-6xl tracking-tight flex items-center gap-16">
            {t}
            <span className="w-2 h-2 rounded-full bg-accent" />
          </span>
        ))}
      </div>
    </section>
  );
}
