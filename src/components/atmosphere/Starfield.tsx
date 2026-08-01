import { useMemo } from "react";
import { mulberry32, seededRange } from "@/lib/random";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

interface StarfieldProps {
  count?: number;
  seed?: number;
  className?: string;
  brighten?: boolean;
}

interface Star {
  x: number;
  y: number;
  size: number;
  delay: number;
  duration: number;
  opacity: number;
}

export function Starfield({ count = 90, seed = 7, className, brighten = false }: StarfieldProps) {
  const reduced = useReducedMotion();

  const stars = useMemo<Star[]>(() => {
    const rand = mulberry32(seed);
    return Array.from({ length: count }, () => ({
      x: seededRange(rand, 0, 100),
      y: seededRange(rand, 0, 100),
      size: seededRange(rand, 0.6, 2.2),
      delay: seededRange(rand, 0, 8),
      duration: seededRange(rand, 3, 7),
      opacity: seededRange(rand, 0.35, brighten ? 1 : 0.85),
    }));
  }, [count, seed, brighten]);

  return (
    <div className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)} aria-hidden>
      {stars.map((star, i) => (
        <span
          key={i}
          className="absolute rounded-full bg-moon-silver"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: star.size,
            height: star.size,
            opacity: star.opacity,
            boxShadow: `0 0 ${star.size * 2}px rgba(191,199,213,0.55)`,
            animation: reduced ? "none" : `star-twinkle ${star.duration}s ease-in-out ${star.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
}
