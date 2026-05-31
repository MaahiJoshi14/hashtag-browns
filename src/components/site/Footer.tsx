import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="bg-background text-foreground border-t border-border/60 px-6 md:px-10 py-16">
      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-12">
        <div>
          <Logo variant="dark" className="mb-6" />
          <p className="text-foreground/70 max-w-sm leading-relaxed">
            Serving the best thick shakes, signature cold coffees, gourmet burgers, boba tea, and fresh waffles in Faridabad. Made with passion every single day.
          </p>
        </div>
        <div>
          <div className="text-xs tracking-widest uppercase text-foreground/50 mb-4">Quick Links</div>
          <ul className="space-y-3 text-foreground/80">
            <li><a href="#menu" className="hover:text-accent transition-colors">Menu</a></li>
            <li><a href="#story" className="hover:text-accent transition-colors">Our Story</a></li>
            <li><a href="#circle" className="hover:text-accent transition-colors">Community</a></li>
            <li><a href="#visit" className="hover:text-accent transition-colors">Find Us</a></li>
          </ul>
        </div>
        <div>
          <div className="text-xs tracking-widest uppercase text-foreground/50 mb-4">Find Us</div>
          <p className="text-foreground/80">Open daily · 11am – 10pm</p>
          <p className="text-foreground/60 mt-2">Shop 69, SCO 22-23, Ground Floor, Sector 16, Faridabad</p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-border/60 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-foreground/50">
        <p>© 2026 Hashtag Browns. Made with joy and ☕</p>
        <p className="font-display italic">Crafted with soul.</p>
      </div>
    </footer>
  );
}
