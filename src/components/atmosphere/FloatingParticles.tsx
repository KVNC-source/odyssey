import { useMemo, type CSSProperties } from "react";
import { mulberry32, seededRange } from "@/lib/random";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

type ParticleVariant = "leaf" | "ember" | "petal" | "dust";

interface FloatingParticlesProps {
  variant: ParticleVariant;
  count?: number;
  seed?: number;
  className?: string;
}

const VARIANT_ANIMATION: Record<ParticleVariant, string> = {
  leaf: "leaf-fall",
  ember: "ember-rise",
  petal: "petal-drift",
  dust: "leaf-fall",
};

function Glyph({ variant }: { variant: ParticleVariant }) {
  if (variant === "leaf") {
    return (
      <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
        <path
          d="M1 5C4 0 10 0 13 5C10 10 4 10 1 5Z"
          fill="var(--color-olive)"
          fillOpacity="0.8"
        />
        <path d="M1 5H13" stroke="var(--color-aegean-night)" strokeOpacity="0.25" strokeWidth="0.5" />
      </svg>
    );
  }
  if (variant === "petal") {
    return (
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
        <ellipse cx="6" cy="6" rx="5" ry="3.2" fill="var(--color-wine)" fillOpacity="0.55" />
      </svg>
    );
  }
  if (variant === "ember") {
    return <span className="block rounded-full bg-terracotta" style={{ width: 3, height: 3 }} />;
  }
  return <span className="block rounded-full bg-moon-silver" style={{ width: 2, height: 2 }} />;
}

export function FloatingParticles({
  variant,
  count = 14,
  seed = 3,
  className,
}: FloatingParticlesProps) {
  const reduced = useReducedMotion();

  const particles = useMemo(() => {
    const rand = mulberry32(seed + variant.length);
    return Array.from({ length: count }, () => ({
      left: seededRange(rand, 0, 100),
      delay: seededRange(rand, 0, 14),
      duration: seededRange(rand, 9, 18),
      drift: seededRange(rand, -80, 80),
      scale: seededRange(rand, 0.7, 1.4),
    }));
  }, [count, seed, variant]);

  if (reduced) return null;

  return (
    <div className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)} aria-hidden>
      {particles.map((p, i) => (
        <div
          key={i}
          className="absolute top-0"
          style={
            {
              left: `${p.left}%`,
              "--drift": `${p.drift}px`,
              animation: `${VARIANT_ANIMATION[variant]} ${p.duration}s linear ${p.delay}s infinite`,
              transform: `scale(${p.scale})`,
            } as CSSProperties
          }
        >
          <Glyph variant={variant} />
        </div>
      ))}
    </div>
  );
}
