import {
  motion,
  useScroll,
  useTransform,
  useMotionValueEvent,
  useSpring,
  useMotionValue,
} from "framer-motion";
import { useRef, useState, useEffect } from "react";

const heroVideo = { url: "/hero-video.mp4" };

const DRIP_DROPS = [
  { left: "42%", size: "0.38rem", delay: 0, duration: 2.5 },
  { left: "51%", size: "0.7rem", delay: 0.18, duration: 2.9 },
  { left: "58%", size: "0.42rem", delay: 0.34, duration: 2.35 },
  { left: "47%", size: "0.52rem", delay: 0.62, duration: 2.75 },
  { left: "54%", size: "0.28rem", delay: 0.92, duration: 2.15 },
  { left: "45%", size: "0.46rem", delay: 1.16, duration: 2.65 },
  { left: "61%", size: "0.34rem", delay: 1.38, duration: 2.4 },
  { left: "49%", size: "0.6rem", delay: 1.7, duration: 3.05 },
];

// Custom magnetic cursor
function MagneticCursor() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 20, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 200, damping: 20, mass: 0.4 });
  const [hover, setHover] = useState(false);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    const over = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      setHover(!!t.closest?.("[data-magnetic]"));
    };
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
    };
  }, [x, y]);

  return (
    <motion.div
      style={{ x: sx, y: sy }}
      className="pointer-events-none fixed top-0 left-0 z-[100] hidden md:block"
    >
      <motion.div
        animate={{
          width: hover ? 80 : 14,
          height: hover ? 80 : 14,
          backgroundColor: hover
            ? "oklch(0.62 0.17 45 / 0.85)"
            : "oklch(0.97 0.022 85 / 0.9)",
          mixBlendMode: hover ? "normal" : "difference",
        }}
        transition={{ type: "spring", stiffness: 250, damping: 22 }}
        className="rounded-full -translate-x-1/2 -translate-y-1/2 flex items-center justify-center text-bean text-[10px] font-medium tracking-widest uppercase"
      >
        {hover && "Brew"}
      </motion.div>
    </motion.div>
  );
}

const TITLE_ROW_1 = "CRAFTED";
const TITLE_ROW_3 = "SOUL.";

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 45,
    damping: 20,
    restDelta: 0.0001,
  });

  // Track velocity for dynamic motion blur
  const { scrollYProgress: rawProgress } = useScroll({ target: ref });
  const scrollVelocity = useSpring(useTransform(rawProgress, (v) => v), {
    stiffness: 100,
    damping: 30
  });

  const titleY = useTransform(smoothProgress, [0, 0.55, 1], [0, -60, -160]);
  const titleScale = useTransform(smoothProgress, [0, 1], [1, 0.86]);
  const overlayOpacity = useTransform(smoothProgress, [0, 0.3, 0.7, 1], [0.45, 0.18, 0.12, 0.22]);
  const videoScale = useTransform(smoothProgress, [0, 0.5, 1], [1.18, 1.04, 1.22]);
  const videoY = useTransform(smoothProgress, [0, 1], ["0%", "-4%"]);
  const contentOpacity = useTransform(smoothProgress, [0, 0.34, 0.72, 1], [1, 0.82, 0.36, 0.1]);
  const tickerX = useTransform(smoothProgress, [0, 1], ["0%", "-40%"]);
  const dripFxOpacity = useTransform(smoothProgress, [0.05, 0.18, 0.92, 1], [0, 1, 1, 0.4]);
  const dripFxY = useTransform(smoothProgress, [0.05, 1], ["-6vh", "10vh"]);
  const dripStreamScaleY = useTransform(smoothProgress, [0.08, 0.88], [0.02, 1]);
  const dripPoolScale = useTransform(smoothProgress, [0.25, 1], [0.4, 1.35]);
  const dripPoolOpacity = useTransform(smoothProgress, [0.2, 0.5, 1], [0, 0.6, 0.88]);
  const progressScaleX = useTransform(smoothProgress, [0, 1], [0, 1]);

  const [progressText, setProgressText] = useState("00%");
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setProgressText(`${String(Math.round(Math.max(0, Math.min(1, v)) * 100)).padStart(2, "0")}%`);
  });

  // Direct Video Scrubbing — simple and responsive
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (videoRef.current && videoRef.current.duration) {
      videoRef.current.currentTime = v * videoRef.current.duration;
    }
  });

  return (
    <>
      <MagneticCursor />
      <section
        id="top"
        ref={ref}
        className="relative h-[145vh] bg-bean text-cream"
      >
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          {/* Video bg, scrubbed by scroll */}
          <motion.div
            style={{ scale: videoScale, y: videoY }}
            className="absolute inset-0"
          >
            <video
              ref={videoRef}
              src={heroVideo.url}
              className="w-full h-full object-cover object-center saturate-[1.08] contrast-[1.05]"
              muted
              playsInline
              preload="auto"
              onLoadedMetadata={(e) => {
                e.currentTarget.currentTime = scrollYProgress.get() * e.currentTarget.duration;
              }}
            />
          </motion.div>

          {/* Layered warm overlays */}
          <motion.div
            style={{ opacity: overlayOpacity }}
            className="absolute inset-0"
            aria-hidden
          >
            <div className="absolute inset-0 bg-gradient-to-b from-bean/45 via-bean/5 to-bean/20" />
            <div className="absolute inset-0 bg-gradient-to-tr from-burnt/40 via-transparent to-clay/30 mix-blend-overlay" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,oklch(0.14_0.02_35/0.6)_100%)]" />
          </motion.div>

          {/* Scroll-synced dripping process */}
          <motion.div
            style={{ opacity: dripFxOpacity, y: dripFxY }}
            className="pointer-events-none absolute inset-0 z-[2]"
            aria-hidden
          >
            <div className="absolute left-1/2 top-[13vh] h-[58vh] w-28 -translate-x-1/2 overflow-visible md:top-[10vh] md:h-[62vh]">
              <motion.div
                style={{ scaleY: dripStreamScaleY }}
                className="absolute left-1/2 top-0 h-full w-[3px] origin-top -translate-x-1/2 rounded-full bg-gradient-to-b from-cream/70 via-burnt/80 to-burnt/0 blur-[0.2px] shadow-[0_0_28px_color-mix(in_oklab,var(--burnt)_80%,transparent)]"
              />
              <motion.div
                style={{ scale: dripPoolScale, opacity: dripPoolOpacity }}
                className="absolute bottom-[-5vh] left-1/2 h-14 w-40 -translate-x-1/2 rounded-full border border-burnt/35 bg-burnt/20 blur-[1px]"
              />
              {DRIP_DROPS.map((drop, index) => (
                <span
                  key={index}
                  className="drip-drop absolute top-0 rounded-full bg-burnt shadow-[0_0_24px_color-mix(in_oklab,var(--burnt)_70%,transparent)]"
                  style={{
                    left: drop.left,
                    width: drop.size,
                    height: `calc(${drop.size} * 1.45)`,
                    animationDelay: `${drop.delay}s`,
                    animationDuration: `${drop.duration}s`,
                  }}
                />
              ))}
              {DRIP_DROPS.slice(0, 6).map((drop, index) => (
                <span
                  key={`mist-${index}`}
                  className="drip-mist absolute bottom-[6vh] rounded-full bg-cream/55"
                  style={{
                    left: `calc(${drop.left} - 18%)`,
                    width: "0.22rem",
                    height: "0.22rem",
                    animationDelay: `${drop.delay + 0.25}s`,
                    animationDuration: `${drop.duration + 0.7}s`,
                  }}
                />
              ))}
            </div>
          </motion.div>

          {/* Grain */}
          <div className="absolute inset-0 grain opacity-40 pointer-events-none" />

          {/* Scroll progress bar — top edge */}
          <div className="absolute top-0 left-0 right-0 z-20 h-[2px] bg-cream/10">
            <motion.div
              style={{ scaleX: progressScaleX, transformOrigin: "0% 50%" }}
              className="h-full bg-gradient-to-r from-burnt via-clay to-cream shadow-[0_0_18px_color-mix(in_oklab,var(--burnt)_70%,transparent)]"
            />
          </div>

          {/* Brew % indicator */}
          <div className="absolute top-6 right-6 md:top-10 md:right-10 z-20 flex items-center gap-2 text-[10px] tracking-[0.4em] uppercase text-cream/70 font-mono">
            <span className="h-px w-6 bg-cream/40" />
            Brew {progressText}
          </div>

          {/* Title — kinetic split typography */}
          <motion.div
            style={{ y: titleY, scale: titleScale, opacity: contentOpacity }}
            className="absolute inset-0 flex flex-col justify-center px-6 md:px-10"
          >
            <div className="max-w-[100rem] mx-auto w-full">
              <h1 className="font-display leading-[0.78] tracking-[-0.04em] whitespace-nowrap">
                {/* CRAFTED — letter mask reveal */}
                <span className="block text-[14vw] md:text-[12vw] lg:text-[11vw] overflow-hidden">
                  {TITLE_ROW_1.split("").map((c, i) => (
                    <motion.span
                      key={i}
                      initial={{ y: "110%", rotate: 8 }}
                      animate={{ y: "0%", rotate: 0 }}
                      transition={{
                        duration: 1.1,
                        delay: 0.2 + i * 0.06,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="inline-block text-cream"
                    >
                      {c}
                    </motion.span>
                  ))}
                </span>

                {/* "with" — italic accent that slides in */}
                <motion.span
                  initial={{ opacity: 0, x: -60, filter: "blur(20px)" }}
                  animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                  transition={{ duration: 1.2, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className="block italic font-light text-[10vw] md:text-[8vw] lg:text-[7vw] text-cream/40 pl-[15vw] md:pl-[25vw] lg:pl-[20vw] -mt-[1vw] -mb-[1vw] flex items-center gap-[2vw]"
                >
                  <motion.span
                    animate={{ scaleX: [0, 1] }}
                    transition={{ duration: 1, delay: 1 }}
                    className="hidden md:block h-px w-[8vw] bg-burnt origin-left"
                  />
                  with
                </motion.span>

                {/* SOUL. — gradient + per-letter rotation */}
                <span className="block text-[14vw] md:text-[12vw] lg:text-[11vw] overflow-hidden">
                  {TITLE_ROW_3.split("").map((c, i) => (
                    <motion.span
                      key={i}
                      initial={{ y: "110%", rotate: -10, scale: 0.7 }}
                      animate={{ y: "0%", rotate: 0, scale: 1 }}
                      transition={{
                        duration: 1.2,
                        delay: 0.9 + i * 0.08,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="inline-block bg-gradient-to-br from-burnt via-clay to-cream bg-clip-text text-transparent"
                      style={{ WebkitTextStroke: "1px transparent" }}
                    >
                      {c}
                    </motion.span>
                  ))}
                </span>
              </h1>
            </div>
          </motion.div>



          {/* Bottom info bar with magnetic CTA */}
          <motion.div
            style={{ opacity: contentOpacity }}
            className="absolute bottom-8 md:bottom-10 left-6 md:left-10 right-6 md:right-10"
          >
            <div className="max-w-[100rem] mx-auto w-full flex items-end justify-between gap-6">
              <div className="max-w-md hidden md:block" />

              <motion.a
                data-magnetic
                href="#menu"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.6, duration: 0.6 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="hidden md:inline-flex relative items-center justify-center w-32 h-32 lg:w-40 lg:h-40 rounded-full bg-burnt text-cream font-display text-lg shrink-0 group overflow-hidden"
              >
                <motion.span
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0"
                >
                  <svg viewBox="0 0 100 100" className="w-full h-full">
                    <defs>
                      <path
                        id="circle-text"
                        d="M 50,50 m -38,0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0"
                      />
                    </defs>
                    <text className="text-[8px] fill-cream tracking-[0.3em] uppercase">
                      <textPath href="#circle-text">
                        Order now · Sip & savor · Order now · Sip & savor ·
                      </textPath>
                    </text>
                  </svg>
                </motion.span>
                <span className="text-2xl lg:text-3xl">→</span>
              </motion.a>
            </div>

            {/* Scroll indicator */}
            <div className="mt-6 flex justify-center">
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="flex flex-col items-center gap-2 text-[10px] tracking-[0.5em] uppercase text-cream/50"
              >
                Scroll to brew
                <span className="w-px h-8 bg-gradient-to-b from-cream/60 to-transparent" />
              </motion.div>
            </div>
          </motion.div>

          {/* Edge ticker - scroll-driven horizontal text */}
          <motion.div
            style={{ x: tickerX, opacity: contentOpacity }}
            className="absolute bottom-0 left-0 right-0 pointer-events-none whitespace-nowrap font-display italic text-[8vw] md:text-[5vw] text-cream/[0.04] leading-none translate-y-[20%]"
          >
            hashtag · browns · hashtag · browns · hashtag · browns · hashtag · browns
          </motion.div>
        </div>
      </section>
    </>
  );
}
