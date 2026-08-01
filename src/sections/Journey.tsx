import { useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Sailboat } from "lucide-react";
import { journeyStops } from "@/content/journey";
import { journeyIcons } from "@/content/journeyIcons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export default function Journey() {
  const [selectedId, setSelectedId] = useState(journeyStops[0].id);
  const trackRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [shipLeft, setShipLeft] = useState(0);
  const reduced = useReducedMotion();

  const selectedStop = journeyStops.find((s) => s.id === selectedId) ?? journeyStops[0];
  const SelectedIcon = journeyIcons[selectedStop.id];

  useLayoutEffect(() => {
    const node = nodeRefs.current[selectedId];
    if (!node) return;
    setShipLeft(node.offsetLeft + node.offsetWidth / 2 - 12);
  }, [selectedId]);

  return (
    <section id="journey" aria-label="The Journey" className="relative bg-aegean-night py-28 sm:py-36">
      <div className="content-band">
        <SectionHeading
          label="II. The Journey"
          title="The Wine-Dark Sea"
          description="Fifteen shores between a war he won and a home he wasn't sure still stood. Choose a waypoint to read what it cost him."
        />
      </div>

      <div className="relative mt-20">
        <div ref={trackRef} className="scrollbar-hide overflow-x-auto pb-4">
          <div className="relative flex w-max items-center gap-14 px-[8vw] py-10 sm:gap-20">
            <span
              aria-hidden
              className="absolute top-1/2 right-[8vw] left-[8vw] h-px -translate-y-1/2"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(90deg, rgba(201,162,74,0.5) 0 8px, transparent 8px 16px)",
              }}
            />

            <div
              className="absolute top-1/2 z-10 -translate-y-1/2 text-olympian-gold transition-[left] duration-700 ease-out"
              style={{ left: shipLeft }}
              aria-hidden
            >
              <Sailboat size={22} className={reduced ? "" : "animate-[gentle-bob_3.4s_ease-in-out_infinite]"} />
            </div>

            {journeyStops.map((stop) => {
              const Icon = journeyIcons[stop.id];
              const active = stop.id === selectedId;
              return (
                <button
                  key={stop.id}
                  ref={(el) => {
                    nodeRefs.current[stop.id] = el;
                  }}
                  type="button"
                  onClick={() => setSelectedId(stop.id)}
                  aria-pressed={active}
                  className="relative z-0 flex shrink-0 flex-col items-center gap-3 focus-visible:outline-none"
                >
                  <span
                    className={cn(
                      "flex h-14 w-14 items-center justify-center rounded-full border transition-all duration-500",
                      active
                        ? "border-olympian-gold bg-olympian-gold/15 text-olympian-gold shadow-[0_0_24px_rgba(201,162,74,0.35)]"
                        : "border-bronze/40 bg-deep-shadow/60 text-moon-silver/70 hover:border-bronze/70 hover:text-moon-silver",
                    )}
                  >
                    <Icon size={20} strokeWidth={1.5} />
                  </span>
                  <span
                    className={cn(
                      "font-label max-w-[6rem] text-center text-[0.6rem] tracking-[0.15em] uppercase transition-colors",
                      active ? "text-olympian-gold" : "text-moon-silver/50",
                    )}
                  >
                    {stop.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="content-band mt-14">
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedStop.id}
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, y: -16 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="texture-marble grid gap-10 rounded-sm p-8 sm:p-12 md:grid-cols-[auto_1fr]"
          >
            <div className="relative z-[2] flex flex-col items-center gap-4 md:items-start">
              <div className="flex h-20 w-20 items-center justify-center rounded-full border border-bronze/50 bg-aegean-night/90 text-olympian-gold">
                <SelectedIcon size={32} strokeWidth={1.4} />
              </div>
              <span className="font-label text-xs tracking-[0.2em] text-bronze uppercase">
                {selectedStop.years}
              </span>
            </div>
            <div className="relative z-[2] flex flex-col gap-4">
              <h3 className="font-display text-3xl text-aegean-night sm:text-4xl">{selectedStop.title}</h3>
              <p className="font-serif text-lg text-bronze italic">{selectedStop.epithet}</p>
              <p className="font-body text-aegean-night/85 text-base leading-relaxed sm:text-lg">
                {selectedStop.description}
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {selectedStop.keyCharacters.map((name) => (
                  <span
                    key={name}
                    className="font-label rounded-full border border-bronze/40 px-3 py-1 text-[0.65rem] tracking-[0.1em] text-bronze uppercase"
                  >
                    {name}
                  </span>
                ))}
              </div>
              <p className="font-serif text-aegean-night/70 mt-2 border-l-2 border-olympian-gold/60 pl-4 text-base italic">
                {selectedStop.significance}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
