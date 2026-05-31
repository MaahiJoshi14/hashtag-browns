import { useMemo, useState, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { MENU } from "./menu-data";
import { useCart } from "./cart-store";

const menuVideo = { url: "/menu-video.mp4" };

export function Menu() {
  const [active, setActive] = useState<string>(MENU[0].id);
  const [hovered, setHovered] = useState<string | null>(null);
  const add = useCart((s) => s.add);
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.2, 1.35]);
  const headerY = useTransform(scrollYProgress, [0, 1], ["0%", "-20%"]);

  const current = useMemo(() => MENU.find((c) => c.id === active) ?? MENU[0], [active]);
  const previewCat = useMemo(
    () => (hovered ? MENU.find((c) => c.id === hovered) : null),
    [hovered],
  );
  const displayCat = previewCat ?? current;
  const activeIndex = MENU.findIndex((c) => c.id === active);

  return (
    <section
      id="menu"
      ref={ref}
      className="relative bg-bean text-cream overflow-hidden"
    >
      {/* video parallax background */}
      <motion.div style={{ y: bgY, scale: bgScale }} className="absolute inset-0 opacity-25">
        <video
          src={menuVideo.url}
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-bean via-bean/80 to-bean" />
        <div className="absolute inset-0 bg-gradient-to-r from-bean via-transparent to-bean/90" />
      </motion.div>
      <div className="absolute inset-0 grain opacity-40 pointer-events-none" />

      {/* Editorial header */}
      <motion.div
        style={{ y: headerY }}
        className="relative max-w-[100rem] mx-auto px-6 md:px-10 pt-32 md:pt-44 pb-10"
      >
        <div className="flex items-end justify-between gap-8 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-[10px] tracking-[0.5em] uppercase text-burnt flex items-center gap-3"
          >
            <span className="h-px w-10 bg-burnt" />
            Vol. 01 — The Menu
          </motion.div>
          <p className="hidden md:block text-[10px] uppercase tracking-[0.4em] text-cream/40">
            All rates · ex. GST
          </p>
        </div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="font-display text-[14vw] md:text-[8vw] leading-[0.85] tracking-tight"
        >
          A daily{" "}
          <span className="italic font-light text-cream/50">ritual,</span>
          <span className="block">
            served{" "}
            <span className="bg-gradient-to-r from-burnt via-clay to-cream bg-clip-text text-transparent">
              with care.
            </span>
          </span>
        </motion.h2>
      </motion.div>

      {/* Category navigator — large editorial list (left) + live preview (right) */}
      <div className="relative max-w-[100rem] mx-auto px-6 md:px-10 pb-32 md:pb-48">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-16">
          {/* LEFT — category index */}
          <div className="lg:col-span-5">
            <div className="flex items-center justify-between text-[10px] tracking-[0.4em] uppercase text-cream/40 mb-6 pb-4 border-b border-cream/10">
              <span>Index</span>
              <span className="tabular-nums">
                {String(activeIndex + 1).padStart(2, "0")} / {String(MENU.length).padStart(2, "0")}
              </span>
            </div>

            <ul
              onMouseLeave={() => setHovered(null)}
              className="divide-y divide-cream/10"
            >
              {MENU.map((cat, i) => {
                const isActive = cat.id === active;
                const isHover = hovered === cat.id;
                return (
                  <li key={cat.id}>
                    <button
                      onMouseEnter={() => setHovered(cat.id)}
                      onClick={() => setActive(cat.id)}
                      className="group relative w-full text-left py-5 md:py-7 flex items-baseline gap-5 overflow-hidden"
                    >
                      <span
                        className={`font-mono text-[10px] tracking-widest tabular-nums transition-colors ${
                          isActive ? "text-burnt" : "text-cream/30 group-hover:text-cream/60"
                        }`}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>

                      <span className="relative flex-1 overflow-hidden">
                        {/* Default label */}
                        <motion.span
                          animate={{ y: isHover || isActive ? "-110%" : "0%" }}
                          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                          className={`block font-display text-3xl md:text-5xl leading-tight ${
                            isActive ? "italic text-burnt/80" : "text-cream/80"
                          }`}
                        >
                          {cat.label}
                        </motion.span>
                        {/* Hover/active duplicate slides up */}
                        <motion.span
                          initial={{ y: "110%" }}
                          animate={{ y: isHover || isActive ? "0%" : "110%" }}
                          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                          className="absolute inset-0 block font-display italic text-3xl md:text-5xl leading-tight text-burnt"
                        >
                          {cat.label}
                        </motion.span>
                      </span>

                      <motion.span
                        animate={{
                          opacity: isHover || isActive ? 1 : 0,
                          x: isHover || isActive ? 0 : -10,
                        }}
                        transition={{ duration: 0.4 }}
                        className="text-burnt text-2xl md:text-3xl shrink-0"
                      >
                        →
                      </motion.span>
                    </button>
                  </li>
                );
              })}
            </ul>

            <p className="mt-10 text-sm text-cream/50 leading-relaxed max-w-md">
              Hover to peek. Click to open. Tap{" "}
              <span className="inline-flex items-center justify-center w-5 h-5 rounded-full border border-cream/40 text-[10px] mx-1">
                +
              </span>{" "}
              to slip something into your bag.
            </p>
          </div>

          {/* RIGHT — live preview pane */}
          <div className="lg:col-span-7 lg:sticky lg:top-24 lg:self-start">
            <div className="relative rounded-3xl border border-cream/10 bg-gradient-to-br from-espresso/60 to-bean/80 backdrop-blur-sm overflow-hidden">
              {/* Glow accent */}
              <div className="absolute -top-32 -right-32 w-80 h-80 rounded-full bg-burnt/20 blur-3xl pointer-events-none" />
              <div className="absolute -bottom-32 -left-32 w-80 h-80 rounded-full bg-clay/15 blur-3xl pointer-events-none" />

              <AnimatePresence mode="wait">
                <motion.div
                  key={displayCat.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="relative p-8 md:p-12"
                >
                  {/* Category meta */}
                  <div className="flex items-center justify-between mb-6 text-[10px] tracking-[0.4em] uppercase text-cream/50">
                    <span className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-burnt animate-pulse" />
                      Now showing
                    </span>
                    <span className="tabular-nums">
                      {displayCat.items.length} items
                    </span>
                  </div>

                  {/* Category title */}
                  <motion.h3
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="font-display text-5xl md:text-7xl leading-none mb-2"
                  >
                    {displayCat.label.split(" ").map((w, i) => (
                      <motion.span
                        key={i}
                        initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
                        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                        transition={{ delay: i * 0.08, duration: 0.6 }}
                        className={`inline-block mr-3 ${i % 2 === 1 ? "italic font-light text-cream/60" : ""}`}
                      >
                        {w}
                      </motion.span>
                    ))}
                  </motion.h3>

                  <div className="h-px w-full bg-gradient-to-r from-burnt/60 via-cream/20 to-transparent mb-8" />

                  {/* Items list */}
                  <ul className="space-y-1 max-h-[28rem] overflow-y-auto pr-2 -mr-2 menu-scroll">
                    {displayCat.items.map((item, i) => {
                      const id = `${displayCat.id}-${item.name}`;
                      const isPreview = previewCat !== null;
                      return (
                        <motion.li
                          key={item.name}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{
                            delay: Math.min(i * 0.015, 0.4),
                            duration: 0.35,
                          }}
                          className="group flex items-center gap-4 py-3 border-b border-cream/5 hover:border-burnt/40 transition-colors"
                        >
                          <span className="font-mono text-[10px] tabular-nums text-cream/30 w-6 shrink-0">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <span className="flex-1 text-base md:text-lg text-cream/90 group-hover:text-cream transition-colors truncate">
                            {item.name}
                          </span>
                          <span className="hidden sm:block flex-1 h-px bg-cream/10 group-hover:bg-burnt/30 transition-colors" />
                          <span className="font-display text-lg md:text-xl text-cream tabular-nums">
                            ₹{item.price}
                          </span>
                          <button
                            disabled={isPreview}
                            onClick={() =>
                              add({ id, name: item.name, price: item.price })
                            }
                            className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-cream/20 text-cream hover:bg-burnt hover:border-burnt hover:text-cream transition-all hover:scale-110 active:scale-95 disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:scale-100"
                            aria-label={`Add ${item.name}`}
                          >
                            <span className="text-lg leading-none">+</span>
                          </button>
                        </motion.li>
                      );
                    })}
                  </ul>

                  {previewCat && (
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="mt-6 text-[10px] tracking-[0.4em] uppercase text-cream/40 text-center"
                    >
                      Click to open this section
                    </motion.p>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
