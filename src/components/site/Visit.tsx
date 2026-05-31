import { motion } from "framer-motion";

export function Visit() {
  return (
    <section id="visit" className="relative bg-foreground text-background py-32 md:py-48 px-6 md:px-10 overflow-hidden">
      <div className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full bg-accent/20 blur-3xl" />
      <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full bg-clay/15 blur-3xl" />

      <div className="relative max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-xs tracking-[0.3em] uppercase text-background/60 mb-6"
        >
          Visit Us
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="font-display text-5xl md:text-8xl leading-[0.9] mb-6 text-balance"
        >
          Drop by &
          <span className="block italic font-light text-background/60">stay a while.</span>
        </motion.h2>
        <p className="text-background/70 text-lg max-w-md mb-16">
          Right in your neighbourhood. Open every day.
        </p>

        <div className="grid md:grid-cols-3 gap-10 md:gap-6 border-t border-background/15 pt-12">
          <div>
            <div className="text-xs tracking-widest uppercase text-background/50 mb-3">Location</div>
            <p className="font-display text-2xl mb-4 leading-snug">
              Hashtag Browns, Shop 69, SCO 22-23,<br />
              Ground Floor, Sector 16, Faridabad
            </p>
            <a 
              href="https://www.google.com/maps/search/?api=1&query=Hashtag+Browns,+Shop+69,+SCO+22-23,+Ground+Floor,+Sector+16+Faridabad" 
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-accent hover:gap-3 transition-all"
            >
              Get Directions <span>→</span>
            </a>
          </div>
          
          <div>
            <div className="text-xs tracking-widest uppercase text-background/50 mb-3">Hours & Details</div>
            <p className="font-display text-2xl">Mon – Sun</p>
            <p className="font-display text-2xl text-background/60 mb-4">11am – 10pm</p>
            <div className="text-xs tracking-widest uppercase text-background/50 mb-1">Average Cost</div>
            <p className="font-display text-xl text-accent">₹800 for two</p>
          </div>

          <div>
            <div className="text-xs tracking-widest uppercase text-background/50 mb-3">Order & Connect</div>
            <p className="font-display text-2xl mb-4">+91 7838216570</p>
            <a
              href="https://wa.me/917838216570"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 rounded-full bg-accent text-accent-foreground px-6 py-3.5 text-sm hover:bg-background hover:text-foreground transition-colors font-medium"
            >
              Order via WhatsApp <span>→</span>
            </a>
          </div>
        </div>

        {/* Newsletter */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-24 rounded-3xl bg-background/5 border border-background/15 p-6 md:p-12 backdrop-blur-sm"
        >
          <div className="grid md:grid-cols-2 gap-6 md:gap-8 items-center">
            <div>
              <div className="text-xs tracking-widest uppercase text-background/50 mb-3">Join the Circle</div>
              <h3 className="font-display text-3xl md:text-4xl">Subscribe for updates, specials & brewing tips.</h3>
            </div>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex gap-2 bg-background/10 rounded-full p-1.5 border border-background/20 overflow-hidden"
            >
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 min-w-0 bg-transparent px-4 md:px-5 py-3 text-background placeholder:text-background/40 outline-none"
              />
              <button className="shrink-0 rounded-full bg-accent text-accent-foreground px-4 md:px-6 py-3 text-sm hover:bg-background hover:text-foreground transition-colors">
                Subscribe
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
