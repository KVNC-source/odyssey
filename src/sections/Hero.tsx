import { ChevronDown } from "lucide-react";
import { Starfield } from "@/components/atmosphere/Starfield";
import { AegeanWaves } from "@/components/atmosphere/AegeanWaves";
import { IthacaSilhouette } from "@/components/atmosphere/IthacaSilhouette";
import { MeanderDivider } from "@/components/ui/MeanderDivider";
import { BronzeButton } from "@/components/ui/BronzeButton";
import { scrollToTarget } from "@/motion/scroll";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export default function Hero() {
  const reduced = useReducedMotion();

  return (
    <section
      id="hero"
      aria-label="The Odyssey — hero"
      className="relative flex h-screen w-full items-center justify-center overflow-hidden bg-aegean-night"
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 12%, rgba(191,199,213,0.10), transparent 60%), linear-gradient(180deg, #090c13 0%, #0e1625 55%, #132038 100%)",
        }}
      />

      <Starfield count={140} seed={4} className="bottom-[35%]" />

      <div
        className="absolute left-1/2 top-[16%] h-24 w-24 -translate-x-1/2 rounded-full bg-moon-silver/90 blur-[1px]"
        style={{
          boxShadow:
            "0 0 90px 30px rgba(191,199,213,0.35), 0 0 200px 90px rgba(191,199,213,0.12)",
          animation: reduced ? "none" : "moon-glow 6s ease-in-out infinite",
        }}
        aria-hidden
      />
      <div
        className="absolute left-1/2 top-[22%] h-[46%] w-px -translate-x-1/2 bg-gradient-to-b from-moon-silver/25 to-transparent"
        aria-hidden
      />

      <div
        className="absolute inset-x-0 top-[18%] h-40 opacity-40"
        style={{
          animation: reduced ? "none" : "cloud-drift 40s ease-in-out infinite",
        }}
        aria-hidden
      >
        <div className="absolute left-[8%] h-10 w-56 rounded-full bg-moon-silver/10 blur-2xl" />
        <div className="absolute left-[55%] top-8 h-8 w-72 rounded-full bg-moon-silver/8 blur-2xl" />
        <div className="absolute left-[30%] top-16 h-6 w-40 rounded-full bg-moon-silver/10 blur-xl" />
      </div>

      <IthacaSilhouette className="inset-x-0 bottom-0 opacity-80" />

      <div
        className="absolute inset-x-0 bottom-[13%] h-16 opacity-50"
        style={{
          background:
            "linear-gradient(180deg, transparent, rgba(191,199,213,0.15))",
          animation: reduced ? "none" : "fog-drift 22s ease-in-out infinite",
          filter: "blur(6px)",
        }}
        aria-hidden
      />

      <AegeanWaves />

      <div className="relative z-10 flex flex-col items-center px-6 text-center">
        <span className="font-label mb-6 text-xs tracking-[0.4em] text-olympian-gold/80 uppercase">
          A Tale of Return
        </span>
        <h1 className="font-engraved font-display text-6xl text-temple-stone sm:text-7xl md:text-8xl lg:text-9xl">
          The Odyssey
        </h1>
        <p className="font-serif mt-8 max-w-xl text-xl leading-relaxed text-moon-silver italic sm:text-2xl">
          Not every voyage seeks a kingdom.
          <br />
          Some seek only the one they yearn for in their heart.
        </p>
        <MeanderDivider className="my-10" />
        <BronzeButton onClick={() => scrollToTarget("#lovers")}>
          Begin the Journey
        </BronzeButton>
      </div>

      <button
        type="button"
        onClick={() => scrollToTarget("#lovers")}
        aria-label="Scroll to the next section"
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-moon-silver/60 transition-colors hover:text-olympian-gold"
        style={{
          animation: reduced ? "none" : "gentle-bob 3s ease-in-out infinite",
        }}
      >
        <ChevronDown size={22} />
      </button>
    </section>
  );
}
