import { useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useScrollProgress } from "@/hooks/useScrollProgress";
import { mapRange, clamp } from "@/lib/math";
import { loverBeats } from "@/content/lovers";
import { Starfield } from "@/components/atmosphere/Starfield";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export default function Lovers() {
  const containerRef = useRef<HTMLDivElement>(null);
  const progress = useScrollProgress(containerRef);
  const reduced = useReducedMotion();

  const beatCount = loverBeats.length;
  const beatIndex = clamp(Math.floor(progress * beatCount), 0, beatCount - 1);
  const beat = loverBeats[beatIndex];

  const seaScale = reduced ? 0.35 : mapRange(progress, 0, 1, 1, 0.08);

  return (
    <section
      id="lovers"
      ref={containerRef}
      aria-label="The Lovers"
      className="relative bg-deep-shadow"
      style={{ height: `${beatCount * 90}vh` }}
    >
      <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(180deg, #090c13 0%, #0e1625 60%, #0b1220 100%)",
          }}
        />
        <Starfield count={50} seed={21} className="top-0 bottom-[50%]" />

        <span className="font-label absolute top-10 left-1/2 -translate-x-1/2 text-xs tracking-[0.4em] text-olympian-gold/70 uppercase">
          I. The Lovers
        </span>

        <div className="content-band relative z-10 grid h-full w-full grid-cols-[1fr_auto_1fr] items-center gap-0">
          <div className="flex flex-col items-end pr-8 text-right sm:pr-12">
            <h3 className="font-display mb-6 text-3xl text-temple-stone sm:text-4xl">Odysseus</h3>
            <div className="h-28 max-w-sm sm:h-24">
              <AnimatePresence mode="wait">
                <motion.p
                  key={beat.id}
                  initial={reduced ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduced ? undefined : { opacity: 0, y: -12 }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className="font-serif text-lg leading-relaxed text-moon-silver italic sm:text-xl"
                >
                  {beat.odysseus}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>

          <div className="relative mx-4 h-40 w-24 shrink-0 sm:h-56 sm:w-40">
            <div
              className="absolute inset-0 origin-center rounded-full bg-gradient-to-b from-aegean-blue/40 via-aegean-blue/70 to-aegean-blue/40 transition-transform duration-500 ease-out will-change-transform"
              style={{ transform: `scaleX(${seaScale})` }}
            />
            <div
              className="absolute inset-0 origin-center rounded-full opacity-60 blur-md transition-transform duration-500 ease-out will-change-transform"
              style={{
                transform: `scaleX(${seaScale})`,
                background: "radial-gradient(ellipse 60% 100% at 50% 50%, rgba(191,199,213,0.4), transparent 70%)",
              }}
            />
          </div>

          <div className="flex flex-col items-start pl-8 text-left sm:pl-12">
            <h3 className="font-display mb-6 text-3xl text-temple-stone sm:text-4xl">Penelope</h3>
            <div className="h-28 max-w-sm sm:h-24">
              <AnimatePresence mode="wait">
                <motion.p
                  key={beat.id}
                  initial={reduced ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduced ? undefined : { opacity: 0, y: -12 }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className="font-serif text-lg leading-relaxed text-moon-silver italic sm:text-xl"
                >
                  {beat.penelope}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>
        </div>

        <span className="font-label absolute bottom-10 left-1/2 -translate-x-1/2 text-[0.65rem] tracking-[0.3em] text-moon-silver/40 uppercase">
          They never touch
        </span>
      </div>
    </section>
  );
}
