import { cn } from "@/lib/utils";

export function IthacaSilhouette({ className }: { className?: string }) {
  return (
    <svg
      className={cn("pointer-events-none absolute h-48 w-full sm:h-64 md:h-72", className)}
      viewBox="0 0 900 160"
      preserveAspectRatio="none"
      aria-hidden
    >
      <path
        d="M0,160 L0,120 C 60,100 110,70 170,80 C 220,88 250,55 300,60 C 350,65 380,30 430,45 C 480,58 510,90 560,85 C 610,80 650,50 700,58 C 760,68 800,100 900,95 L900,160 Z"
        fill="#080d18"
        opacity="0.92"
      />
    </svg>
  );
}
