import { ArrowUp } from "lucide-react";
import { motion } from "motion/react";
import { Starfield } from "@/components/atmosphere/Starfield";
import { FloatingParticles } from "@/components/atmosphere/FloatingParticles";
import { IthacaSilhouette } from "@/components/atmosphere/IthacaSilhouette";
import { AegeanWaves } from "@/components/atmosphere/AegeanWaves";
import { MeanderDivider } from "@/components/ui/MeanderDivider";
import { scrollToTarget } from "@/motion/scroll";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export default function SiteFooter() {
  const reduced = useReducedMotion();

  return (
    <footer
      aria-label="Closing"
      className="texture-grain relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-deep-shadow px-6 py-24"
      style={{
        background:
          "linear-gradient(180deg, #090c13 0%, #050709 55%, #000000 100%)",
      }}
    >
      <Starfield count={110} seed={99} brighten className="inset-0" />
      <FloatingParticles
        variant="dust"
        count={16}
        seed={91}
        className="bottom-1/3"
      />

      <div
        aria-hidden
        className="absolute left-1/2 top-[30%] h-120 w-120 -translate-x-1/2 -translate-y-1/2 rounded-full blur-[110px]"
        style={{
          background:
            "radial-gradient(circle, rgba(201,162,74,0.3), transparent 70%)",
          animation: reduced ? "none" : "moon-glow 7s ease-in-out infinite",
        }}
      />

      <IthacaSilhouette className="inset-x-0 bottom-0 opacity-90" />
      <AegeanWaves className="h-40 opacity-90" />

      <motion.div
        initial={reduced ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="content-band relative z-10 flex max-w-3xl flex-col items-center gap-8 text-center"
      >
        <span className="font-label text-xs tracking-[0.4em] text-olympian-gold/70 uppercase">
          VI. The Return
        </span>

        <h2 className="font-engraved font-display max-w-3xl text-4xl leading-snug text-temple-stone sm:text-6xl md:text-7xl">
          Every voyage ends where love remains.
        </h2>

        <p className="font-serif max-w-xl text-lg text-moon-silver italic sm:text-xl">
          Ithaca was never the harbor he was sailing toward. She was.
        </p>

        <MeanderDivider className="my-2" />

        <div className="flex flex-col items-center gap-6">
          <span className="font-label text-[0.65rem] tracking-[0.5em] text-olympian-gold/70 uppercase">
            For Clarissa
          </span>

          <p className="font-serif max-w-2xl text-xl leading-relaxed text-moon-silver italic sm:text-2xl">
            Every telling of Odysseus ends with his return to Ithaca. Mine
            begins the moment I fell in love with you.
          </p>

          <motion.p
            initial={reduced ? false : { opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            className="font-display bg-gradient-to-r from-olympian-gold via-temple-stone to-olympian-gold bg-clip-text text-2xl leading-snug tracking-wide text-transparent sm:text-4xl"
            style={{
              backgroundSize: "220% auto",
              animation: reduced
                ? "none"
                : "gold-shimmer-text 5s linear infinite alternate, gold-glow-pulse 3.4s ease-in-out infinite",
            }}
          >
            If this is my Odyssey,
            <br />
            then you will always been my Ithaca.
          </motion.p>
        </div>

        <MeanderDivider className="my-2" />

        <nav aria-label="Footer">
          <button
            type="button"
            onClick={() => scrollToTarget("#hero")}
            className="group inline-flex items-center gap-3 rounded-sm border border-bronze/40 px-6 py-3 transition-all duration-500 ease-out hover:border-olympian-gold hover:-translate-y-0.5 hover:shadow-[0_8px_30px_rgba(201,162,74,0.25)]"
          >
            <ArrowUp
              size={16}
              className="text-olympian-gold transition-transform duration-500 group-hover:-translate-y-1"
            />
            <span className="font-label text-xs tracking-[0.25em] text-temple-stone/90 uppercase">
              Return to the Beginning
            </span>
          </button>
        </nav>
      </motion.div>
    </footer>
  );
}
