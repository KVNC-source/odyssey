import type { GodEffect as GodEffectKey } from "@/content/olympians";
import { FloatingParticles } from "./FloatingParticles";
import { Starfield } from "./Starfield";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

export function GodEffect({ effect, className }: { effect: GodEffectKey; className?: string }) {
  const reduced = useReducedMotion();

  return (
    <div className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)} aria-hidden>
      {effect === "athena" && (
        <>
          <div
            className="absolute inset-0"
            style={{
              background: "radial-gradient(ellipse 70% 60% at 50% 20%, rgba(59,108,142,0.28), transparent 65%)",
            }}
          />
          <FloatingParticles variant="leaf" count={10} seed={41} />
          <Starfield count={24} seed={42} brighten className="top-0 bottom-1/2" />
        </>
      )}

      {effect === "poseidon" && (
        <>
          <div
            className="absolute inset-0"
            style={{
              background: "linear-gradient(180deg, transparent 40%, rgba(59,108,142,0.35) 100%)",
              animation: reduced ? "none" : "fog-drift 16s ease-in-out infinite",
            }}
          />
          <div className="absolute inset-0 opacity-40" style={{ backdropFilter: "blur(0.5px)" }} />
        </>
      )}

      {effect === "hermes" && (
        <div
          className="absolute top-[30%] h-px w-24 bg-gradient-to-r from-transparent via-olympian-gold to-transparent"
          style={{ animation: reduced ? "none" : "wing-shimmer 3.5s linear infinite" }}
        />
      )}

      {effect === "zeus" && (
        <div
          className="absolute inset-0 bg-moon-silver"
          style={{ animation: reduced ? "none" : "lightning-flash 7s ease-in-out infinite" }}
        />
      )}

      {effect === "aphrodite" && (
        <>
          <div
            className="absolute inset-0"
            style={{
              background: "radial-gradient(ellipse 70% 60% at 50% 30%, rgba(166,93,59,0.25), transparent 65%)",
            }}
          />
          <FloatingParticles variant="petal" count={12} seed={51} />
        </>
      )}

      {effect === "hestia" && (
        <>
          <div
            className="absolute inset-0"
            style={{
              background: "radial-gradient(ellipse 60% 50% at 50% 85%, rgba(166,93,59,0.35), transparent 70%)",
              animation: reduced ? "none" : "flicker 2.4s ease-in-out infinite",
            }}
          />
          <FloatingParticles variant="ember" count={10} seed={52} />
        </>
      )}

      {effect === "apollo" && (
        <div
          className="absolute inset-0"
          style={{
            background: "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(201,162,74,0.3), transparent 65%)",
          }}
        />
      )}

      {effect === "artemis" && (
        <>
          <div
            className="absolute inset-0"
            style={{
              background: "radial-gradient(ellipse 70% 60% at 50% 15%, rgba(191,199,213,0.25), transparent 65%)",
            }}
          />
          <Starfield count={36} seed={53} brighten className="top-0 bottom-1/3" />
        </>
      )}

      {effect === "none" && (
        <div
          className="absolute inset-0"
          style={{
            background: "radial-gradient(ellipse 70% 60% at 50% 20%, rgba(201,162,74,0.14), transparent 65%)",
          }}
        />
      )}
    </div>
  );
}
