import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState } from "react";
import { useCart } from "./cart-store";
import { Logo } from "./Logo";

const links = [
  { href: "#menu", label: "Menu" },
  { href: "#story", label: "Story" },
  { href: "#circle", label: "Circle" },
  { href: "#visit", label: "Visit" },
];

export function Nav() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 60));
  const count = useCart((s) => s.items.reduce((n, i) => n + i.qty, 0));
  const setOpen = useCart((s) => s.setOpen);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-bean/80 backdrop-blur-xl border-b border-cream/10 text-cream"
          : "bg-transparent text-cream"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-5 flex items-center justify-between">
        <a href="#top" className="group">
          <Logo variant="light" />
        </a>
        <nav className="hidden md:flex items-center gap-10 text-xs tracking-[0.2em] uppercase">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="relative opacity-70 hover:opacity-100 transition-opacity after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-current hover:after:w-full after:transition-all after:duration-300"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <button
          onClick={() => setOpen(true)}
          className="relative inline-flex items-center gap-2 text-sm rounded-full bg-cream text-bean px-5 py-2.5 hover:bg-burnt hover:text-cream transition-colors"
        >
          <span>Bag</span>
          <span className="tabular-nums opacity-80">({count})</span>
          {count > 0 && (
            <motion.span
              key={count}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-burnt border-2 border-bean"
            />
          )}
        </button>
      </div>
    </motion.header>
  );
}
