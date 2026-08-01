import type { CSSProperties } from "react";
import { motion } from "motion/react";
import { journalEntries, type JournalEntry } from "@/content/journal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MeanderDivider } from "@/components/ui/MeanderDivider";
import { Starfield } from "@/components/atmosphere/Starfield";
import { FloatingParticles } from "@/components/atmosphere/FloatingParticles";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

const SEAL_COLOR: Record<string, string> = {
  wine: "var(--color-wine)",
  olive: "var(--color-olive)",
  gold: "var(--color-olympian-gold)",
  bronze: "var(--color-bronze)",
  owl: "var(--color-moon-silver)",
  trident: "var(--color-aegean-blue)",
  lyre: "var(--color-olympian-gold)",
  laurel: "var(--color-olive)",
  torch: "var(--color-terracotta)",
  wax: "var(--color-wine)",
  constellation: "var(--color-aegean-night)",
  marble: "var(--color-temple-stone)",
};

const LIGHT_SEALS = new Set(["owl", "marble"]);

const GREEK_NUMERALS: Record<number, string> = {
  1: "Α",
  2: "Β",
  3: "Γ",
  4: "Δ",
  5: "Ε",
  6: "Ϛ",
  7: "Ζ",
  8: "Η",
  9: "Θ",
  10: "Ι",
};

function greekYear(date: string) {
  const match = date.match(/(\d+)/);
  if (!match) return null;
  const n = Number(match[1]);
  return GREEK_NUMERALS[n] ?? null;
}

const closingLines = [
  "If Odysseus spent twenty years searching for Ithaca, then somewhere along my own journey, I realized my heart had already found its north. It found you, Clarissa.",
  "You have never needed saving, waiting, or becoming anyone other than yourself. You stand with a quiet strength that asks for nothing, yet inspires everything around it. Loving you has never been about possessing you. It has always been about celebrating the remarkable person you already are.",
  "Should anyone ever ask what I carried home from my own odyssey, my answer would be simple. I found someone whose kindness, courage, and light changed the way I see the world. And if there is one truth I wish to leave written beneath these stars, it is this: I love you, Clarissa.",
];

const FINALE_PHRASE = "I love you, Clarissa.";
const finaleLine = closingLines[closingLines.length - 1];
const finaleSplitIndex = finaleLine.indexOf(FINALE_PHRASE);
const finalePrefix =
  finaleSplitIndex >= 0 ? finaleLine.slice(0, finaleSplitIndex) : finaleLine;
const spokenLines =
  finaleSplitIndex >= 0 ? closingLines.slice(0, -1) : closingLines;

function JournalPage({ entry, index }: { entry: JournalEntry; index: number }) {
  const reduced = useReducedMotion();
  const numeral = greekYear(entry.date);
  const tilt = index % 2 === 0 ? "-0.6deg" : "0.6deg";
  const sealColor = SEAL_COLOR[entry.seal ?? "bronze"];

  return (
    <motion.article
      initial={reduced ? false : { opacity: 0, y: 48, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        duration: 0.9,
        ease: [0.22, 1, 0.36, 1],
        delay: reduced ? 0 : (index % 2) * 0.12,
      }}
      className="texture-parchment group relative overflow-hidden rounded-sm p-8 shadow-[0_30px_70px_rgba(0,0,0,0.45)] transition-shadow duration-700 ease-out hover:shadow-[0_35px_90px_rgba(0,0,0,0.5),0_0_70px_-16px_rgba(201,162,74,0.45)] sm:p-10"
      style={{ transform: `rotate(${tilt})` }}
    >
      <span
        aria-hidden
        className="absolute top-4 left-4 h-6 w-6 border-t border-l border-olympian-gold/35 transition-colors duration-500 group-hover:border-olympian-gold/70"
      />
      <span
        aria-hidden
        className="absolute bottom-4 right-4 h-6 w-6 border-r border-b border-olympian-gold/35 transition-colors duration-500 group-hover:border-olympian-gold/70"
      />

      <div
        aria-hidden
        className={cn(
          "absolute top-6 right-6 flex h-12 w-12 items-center justify-center rounded-full text-[0.6rem] font-semibold transition-transform duration-500 ease-out group-hover:scale-110",
          LIGHT_SEALS.has(entry.seal ?? "")
            ? "text-aegean-night/80"
            : "text-temple-stone/90",
        )}
        style={
          {
            background: `radial-gradient(circle at 35% 30%, color-mix(in srgb, ${sealColor} 88%, white 10%), ${sealColor})`,
            animation: reduced ? "none" : "seal-glow-pulse 3.6s ease-in-out infinite",
            "--seal-glow": `color-mix(in srgb, ${sealColor} 65%, transparent)`,
          } as CSSProperties
        }
      >
        <span className="font-display">Ω</span>
      </div>

      <div className="relative z-[2] mb-5 flex items-center gap-3">
        {numeral && (
          <span className="font-display flex h-8 w-8 items-center justify-center rounded-full border border-bronze/50 text-sm text-bronze">
            {numeral}
          </span>
        )}
        <span className="font-label text-[0.65rem] tracking-[0.25em] text-bronze/80 uppercase">
          {entry.date}
        </span>
      </div>

      <h3 className="font-display relative z-[2] pr-14 text-2xl leading-snug text-aegean-night sm:text-3xl">
        {entry.title}
      </h3>
      <p className="font-serif relative z-[2] mt-1 mb-6 text-sm text-bronze italic">
        {entry.author}
      </p>

      <div className="relative z-[2] flex flex-col gap-4">
        {entry.body.map((paragraph, i) => {
          const isClosing =
            i === entry.body.length - 1 && entry.body.length > 1;
          return (
            <p
              key={i}
              className={cn(
                "font-reading text-aegean-night/85 text-lg leading-relaxed",
                i === 0 &&
                  "first-letter:font-display first-letter:float-left first-letter:mr-2 first-letter:text-5xl first-letter:leading-[0.85] first-letter:text-wine",
                isClosing && "font-serif mt-1 text-wine/90 text-base italic",
              )}
            >
              {paragraph}
            </p>
          );
        })}
      </div>
    </motion.article>
  );
}

export default function Journal() {
  const reduced = useReducedMotion();

  return (
    <section
      id="journal"
      aria-label="The Journal"
      className="texture-grain relative overflow-hidden bg-aegean-night py-28 sm:py-36"
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 90% 45% at 50% 0%, rgba(201,162,74,0.14), transparent 62%), linear-gradient(180deg, #0e1625 0%, #0b1220 55%, #090c13 100%)",
        }}
      />
      <Starfield count={50} seed={63} className="bottom-[60%]" />
      <FloatingParticles variant="dust" count={22} seed={41} />

      <div
        aria-hidden
        className="absolute left-1/2 top-10 h-64 w-64 -translate-x-1/2 rounded-full blur-3xl"
        style={{
          background: "radial-gradient(circle, rgba(201,162,74,0.2), transparent 70%)",
          animation: reduced ? "none" : "ambient-glow-drift 8s ease-in-out infinite",
        }}
      />

      <div className="content-band relative z-10">
        <SectionHeading
          label="V. The Journal"
          title="Ithaca, At Last"
          description="Not the palace, not the throne — only the hands that never stopped weaving his name into the world."
        />

        <div className="mt-20 grid gap-10 lg:grid-cols-2 lg:gap-12">
          {journalEntries.map((entry, index) => (
            <JournalPage key={entry.id} entry={entry} index={index} />
          ))}
        </div>

        <motion.div
          initial={reduced ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto mt-24 flex max-w-2xl flex-col items-center gap-8 text-center"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute top-1/2 left-1/2 z-[-1] h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl sm:h-96 sm:w-96"
            style={{
              background: "radial-gradient(circle, rgba(201,162,74,0.3), transparent 70%)",
              animation: reduced ? "none" : "ambient-glow-drift 6s ease-in-out infinite",
            }}
          />
          <Starfield count={20} seed={77} brighten className="opacity-80" />

          <MeanderDivider />
          {spokenLines.map((line) => (
            <p
              key={line}
              className="font-serif text-xl leading-relaxed text-moon-silver italic sm:text-2xl"
            >
              &ldquo;{line}&rdquo;
            </p>
          ))}

          <div className="flex flex-col items-center gap-2">
            <p className="font-serif text-xl leading-relaxed text-moon-silver italic sm:text-2xl">
              &ldquo;{finalePrefix}
            </p>
            <motion.div
              initial={reduced ? false : { opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
              className="mt-1 flex items-center justify-center gap-3 sm:gap-4"
            >
              <span
                aria-hidden
                className="text-sm text-olympian-gold/70 sm:text-base"
                style={{ animation: reduced ? "none" : "star-twinkle 2.6s ease-in-out infinite" }}
              >
                ✦
              </span>
              <p
                className="font-display bg-gradient-to-r from-olympian-gold via-temple-stone to-olympian-gold bg-clip-text text-3xl leading-snug tracking-wide text-transparent sm:text-5xl"
                style={{
                  backgroundSize: "220% auto",
                  animation: reduced
                    ? "none"
                    : "gold-shimmer-text 5s linear infinite alternate, gold-glow-pulse 3.4s ease-in-out infinite",
                }}
              >
                {FINALE_PHRASE}&rdquo;
              </p>
              <span
                aria-hidden
                className="text-sm text-olympian-gold/70 sm:text-base"
                style={{
                  animation: reduced ? "none" : "star-twinkle 2.6s ease-in-out 1.3s infinite",
                }}
              >
                ✦
              </span>
            </motion.div>
          </div>

          <span className="font-label mt-2 text-[0.65rem] tracking-[0.35em] text-olympian-gold/70 uppercase">
            recorded the day the king came home
          </span>
        </motion.div>
      </div>
    </section>
  );
}
