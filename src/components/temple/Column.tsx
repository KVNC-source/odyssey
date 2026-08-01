import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface ColumnProps {
  name: string;
  Icon: LucideIcon;
  onClick: () => void;
}

export function Column({ name, Icon, onClick }: ColumnProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group relative flex shrink-0 flex-col items-center gap-4 focus-visible:outline-none"
    >
      <div
        className={cn(
          "relative h-56 w-16 overflow-hidden rounded-t-[3px] rounded-b-[3px] border border-bronze/25 sm:h-64 sm:w-20",
          "bg-temple-stone transition-transform duration-500 ease-out group-hover:-translate-y-1.5",
        )}
      >
        <div
          className="absolute inset-0 opacity-70"
          style={{
            backgroundImage:
              "repeating-linear-gradient(90deg, rgba(9,12,19,0.12) 0 2px, transparent 2px 11px)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(255,255,255,0.35), transparent 20%, transparent 80%, rgba(9,12,19,0.2))",
          }}
        />
        <div className="absolute inset-x-0 top-0 h-3 bg-bronze/50" />
        <div className="absolute inset-x-0 bottom-0 h-3 bg-bronze/50" />

        <div className="absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-bronze/50 bg-aegean-night/85 text-olympian-gold shadow-[0_0_18px_rgba(201,162,74,0.25)] transition-shadow duration-500 group-hover:shadow-[0_0_28px_rgba(201,162,74,0.45)]">
          <Icon size={18} strokeWidth={1.5} />
        </div>
      </div>
      <span className="font-label text-xs tracking-[0.2em] text-moon-silver/70 uppercase transition-colors group-hover:text-olympian-gold">
        {name}
      </span>
    </button>
  );
}
