import { useMemo } from "react";
import { mulberry32, seededRange } from "@/lib/random";
import { useReducedMotion } from "@/hooks/useReducedMotion";

function BirdGlyph() {
  return (
    <svg width="22" height="10" viewBox="0 0 22 10" fill="none">
      <path
        d="M1 6C4 1 8 1 11 6C14 1 18 1 21 6"
        stroke="#BFC7D5"
        strokeOpacity="0.65"
        strokeWidth="1.2"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

export function Birds({ count = 3, seed = 11 }: { count?: number; seed?: number }) {
  const reduced = useReducedMotion();

  const birds = useMemo(() => {
    const rand = mulberry32(seed);
    return Array.from({ length: count }, () => ({
      top: seededRange(rand, 15, 45),
      delay: seededRange(rand, 0, 20),
      duration: seededRange(rand, 22, 34),
    }));
  }, [count, seed]);

  if (reduced) return null;

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {birds.map((bird, i) => (
        <div
          key={i}
          className="absolute"
          style={{
            top: `${bird.top}%`,
            left: 0,
            animation: `bird-fly ${bird.duration}s linear ${bird.delay}s infinite`,
          }}
        >
          <BirdGlyph />
        </div>
      ))}
    </div>
  );
}
