import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

interface AegeanWavesProps {
  className?: string;
  tone?: "night" | "day";
}

function WaveLayer({ opacity, duration, fill, reverse }: { opacity: number; duration: number; fill: string; reverse?: boolean }) {
  const reduced = useReducedMotion();
  return (
    <div
      className="absolute bottom-0 left-0 h-full w-[200%]"
      style={{
        animation: reduced ? "none" : `wave-drift ${duration}s linear infinite`,
        animationDirection: reverse ? "reverse" : "normal",
        opacity,
      }}
    >
      <svg viewBox="0 0 2880 220" width="100%" height="100%" preserveAspectRatio="none">
        <path
          d="M0,110 C 240,180 480,40 720,90 C 960,140 1200,190 1440,110 C 1680,30 1920,180 2160,110 C 2400,40 2640,190 2880,110 L2880,220 L0,220 Z"
          fill={fill}
        />
      </svg>
    </div>
  );
}

export function AegeanWaves({ className, tone = "night" }: AegeanWavesProps) {
  const base = tone === "night" ? "#0b1220" : "#3b6c8e";
  return (
    <div className={cn("pointer-events-none absolute inset-x-0 bottom-0 h-56 overflow-hidden", className)} aria-hidden>
      <WaveLayer opacity={0.55} duration={26} fill={"#132038"} />
      <WaveLayer opacity={0.75} duration={19} fill={"#0f1a2e"} reverse />
      <WaveLayer opacity={1} duration={14} fill={base} />
    </div>
  );
}
