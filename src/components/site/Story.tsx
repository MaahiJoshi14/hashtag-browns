import { motion } from "framer-motion";
import interior from "@/assets/cafe-interior.png";
import icedCoffee from "@/assets/iced-coffee.png";
import waffle from "@/assets/waffle.png";
import mocktail from "@/assets/mocktail.png";

export function Story() {
  return (
    <section id="story" className="relative py-32 md:py-48 px-6 md:px-10">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-xs tracking-[0.3em] uppercase text-foreground/50 mb-6"
        >
          Our Story
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          className="font-display text-5xl md:text-7xl lg:text-8xl leading-[0.95] max-w-4xl text-balance"
        >
          Purity in every bean.
          <span className="block italic font-light text-foreground/60">
            Clarity in every sip.
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 }}
          className="mt-10 max-w-xl text-foreground/70 text-lg leading-relaxed"
        >
          At Hashtag Browns, we believe the best conversations happen over a warm mug. Our space is your home away from home — whether you're working through the day or catching up with your favourite human.
        </motion.p>

        {/* Image Collage */}
        <div className="mt-24 md:mt-32 grid grid-cols-2 md:grid-cols-12 gap-5 md:gap-10 items-start">
          {/* Row 1: Logo Card + Pasta */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="order-1 md:order-1 col-span-2 md:col-span-7 aspect-[4/3] rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-[var(--shadow-soft)] group"
          >
            <img 
              src={interior} 
              alt="Hashtag Browns interior" 
              loading="lazy" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[2s] ease-out" 
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 1.2, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="order-3 md:order-2 col-span-1 md:col-span-5 aspect-square rounded-2xl md:rounded-[2.5rem] overflow-hidden shadow-[var(--shadow-soft)] md:mt-20 group"
          >
            <img 
              src={waffle} 
              alt="Gourmet waffle dessert" 
              loading="lazy" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[2s] ease-out" 
            />
          </motion.div>

          {/* Row 2: Matcha + Coffee */}
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 1.2, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="order-2 md:order-3 col-span-2 md:col-span-7 aspect-[4/3] rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-[var(--shadow-soft)] md:-mt-12 group"
          >
            <img 
              src={mocktail} 
              alt="Signature lime mocktail" 
              loading="lazy" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[2s] ease-out" 
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 120 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="order-4 md:order-4 col-span-1 md:col-span-5 aspect-square rounded-2xl md:rounded-[2.5rem] overflow-hidden shadow-[var(--shadow-soft)] md:mt-8 group"
          >
            <img 
              src={icedCoffee} 
              alt="Swirled iced coffee" 
              loading="lazy" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[2s] ease-out" 
            />
          </motion.div>
        </div>

      </div>
    </section>
  );
}
