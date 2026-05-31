import { motion } from "framer-motion";

const reviews = [
  {
    text: "Best cold coffee in Faridabad so far! Their javachips frappe is better than Starbucks one. Thick shakes are amazing, and their brownie is so fresh.",
    name: "Binni Neupane",
    src: "Google Review",
  },
  {
    text: "Their Hashtag Browns Special Coffee is a MUST MUST try. Very nominal rates and tastes AMAZING! Officially switching from Third Wave to them now ♥️",
    name: "Kriti Sapra",
    src: "Local Guide",
  },
  {
    text: "Dine in was outstanding! Excellent food, prompt service, and highly suitable for all group sizes. A solid 5/5.",
    name: "Jitesh Ratra",
    src: "Google Review",
  },
  {
    text: "Fantastic takeaway! Quick service, no wait time, and great taste as always. Highly recommended!",
    name: "Inderdeep Singh",
    src: "Google Review",
  },
];

export function Reviews() {
  return (
    <section id="circle" className="relative py-32 md:py-48 px-6 md:px-10 bg-secondary">
      <div className="max-w-[100rem] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-xs tracking-[0.3em] uppercase text-foreground/50 mb-6"
        >
          The Browns Circle
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="font-display text-5xl md:text-7xl mb-16 text-balance"
        >
          What people <span className="italic font-light text-foreground/60">say</span>
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviews.map((r, i) => (
            <motion.figure
              key={r.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: i * 0.12 }}
              className="bg-card rounded-3xl p-8 md:p-10 border border-border/60 shadow-[var(--shadow-soft)] hover:-translate-y-1 transition-transform duration-500 flex flex-col justify-between"
            >
              <div>
                <div className="text-accent text-lg tracking-widest mb-6">★★★★★</div>
                <blockquote className="font-display text-lg md:text-xl leading-snug text-foreground/90 text-balance">
                  "{r.text}"
                </blockquote>
              </div>
              <figcaption className="mt-8 flex items-center justify-between text-xs border-t border-border/40 pt-4">
                <span className="text-foreground font-semibold truncate max-w-[60%]">{r.name}</span>
                <span className="text-foreground/50 uppercase tracking-widest shrink-0">{r.src}</span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
