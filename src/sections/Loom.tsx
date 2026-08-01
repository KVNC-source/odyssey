import { useMemo, useRef } from "react";
import { useScrollProgress } from "@/hooks/useScrollProgress";
import { clamp } from "@/lib/math";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const ROW_COUNT = 30;
const WARP_COUNT = 20;

const THREAD_COLOR = "#f6f1e6";
const HEART_COLOR = "#a3293a";

// Simple pixel-art heart, hand-authored and left-right symmetric.
// Taller than it is wide (12 rows x 10 cols) so it doesn't read as flat.
const HEART_BITMAP = [
  "0110000110",
  "1111001111",
  "1111111111",
  "1111111111",
  "0111111110",
  "0111111110",
  "0011111100",
  "0011111100",
  "0001111000",
  "0001111000",
  "0000110000",
  "0000110000",
];

const HEART_TOP_ROW = 4;
const HEART_ROW_SPAN = 22;
const HEART_LEFT_PCT = 31;
const HEART_WIDTH_PCT = 38;

function rowBackground(index: number) {
  if (index < HEART_TOP_ROW || index >= HEART_TOP_ROW + HEART_ROW_SPAN) {
    return THREAD_COLOR;
  }

  const bitmapRow = Math.floor(
    ((index - HEART_TOP_ROW) / HEART_ROW_SPAN) * HEART_BITMAP.length,
  );
  const pattern = HEART_BITMAP[bitmapRow];
  const cellWidth = HEART_WIDTH_PCT / pattern.length;

  const stops = [`${THREAD_COLOR} 0%`, `${THREAD_COLOR} ${HEART_LEFT_PCT}%`];
  for (let i = 0; i < pattern.length; i++) {
    const color = pattern[i] === "1" ? HEART_COLOR : THREAD_COLOR;
    const start = HEART_LEFT_PCT + i * cellWidth;
    const end = start + cellWidth;
    stops.push(`${color} ${start}%`, `${color} ${end}%`);
  }
  stops.push(
    `${THREAD_COLOR} ${HEART_LEFT_PCT + HEART_WIDTH_PCT}%`,
    `${THREAD_COLOR} 100%`,
  );

  return `linear-gradient(to right, ${stops.join(", ")})`;
}

export default function Loom() {
  const containerRef = useRef<HTMLDivElement>(null);
  const rawProgress = useScrollProgress(containerRef);
  const reduced = useReducedMotion();
  const progress = reduced ? 0.6 : rawProgress;

  const rows = useMemo(
    () => Array.from({ length: ROW_COUNT }, (_, i) => i),
    [],
  );
  const warps = useMemo(
    () => Array.from({ length: WARP_COUNT }, (_, i) => i),
    [],
  );

  const messageOpacity = clamp((progress - 0.82) / 0.14, 0, 1);

  return (
    <section
      id="loom"
      ref={containerRef}
      aria-label="Penelope's Loom"
      className="relative bg-deep-shadow"
      style={{ height: "340vh" }}
    >
      <div className="sticky top-0 flex h-screen w-full flex-col items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(180deg, #090c13 0%, #12192a 100%)",
          }}
        />

        <div className="content-band relative z-10 mb-10 text-center">
          <SectionHeading
            label="IV. Your Loom"
            title="Woven by Day, Undone by Night"
            description="Scroll onward, and the cloth grows beneath your hands. Scroll back, and watch how you quietly take it apart again."
            className="mb-2"
          />
        </div>

        <div className="relative flex h-[46vh] w-[min(90vw,640px)] items-center justify-center rounded-sm border border-bronze/40 bg-aegean-night/40 px-6 py-8 shadow-[0_30px_80px_rgba(0,0,0,0.5)]">
          <div
            className="absolute -top-3 right-8 left-8 h-3 rounded-full bg-bronze/70"
            aria-hidden
          />
          <div className="relative h-full w-full overflow-hidden">
            <div
              className="absolute inset-0 flex justify-between px-1"
              aria-hidden
            >
              {warps.map((w) => (
                <span key={w} className="h-full w-px bg-parchment/25" />
              ))}
            </div>

            <div
              className="absolute inset-0 flex flex-col justify-between py-1"
              aria-hidden
            >
              {rows.map((row) => {
                const rowProgress = clamp(progress * ROW_COUNT - row, 0, 1);
                return (
                  <div
                    key={row}
                    className="h-px w-full"
                    style={{ opacity: rowProgress > 0 ? 1 : 0.12 }}
                  >
                    <div
                      className="h-[3px] origin-left transition-transform duration-300 ease-out will-change-transform"
                      style={{
                        transform: `scaleX(${rowProgress})`,
                        background: rowBackground(row),
                        boxShadow:
                          rowProgress > 0.02
                            ? "0 0 6px rgba(246,241,230,0.35)"
                            : "none",
                      }}
                    />
                  </div>
                );
              })}
            </div>

            <div
              className="absolute inset-0 flex items-center justify-center transition-opacity duration-700"
              style={{ opacity: messageOpacity }}
            >
              <p
                className="font-display rounded-sm px-5 py-3 text-center text-lg tracking-[0.15em] text-temple-stone sm:px-6 sm:py-4 sm:text-xl"
                style={{
                  background: "rgba(9,12,19,0.72)",
                  backdropFilter: "blur(2px)",
                  boxShadow: "0 0 0 1px rgba(232,217,183,0.15)",
                }}
              >
                You became my Ithaca
                <br />I will sail to you forever
              </p>
            </div>
          </div>
        </div>

        <span className="font-label mt-8 text-[0.65rem] tracking-[0.3em] text-moon-silver/40 uppercase">
          {Math.round(progress * 100)}% woven
        </span>
      </div>
    </section>
  );
}
