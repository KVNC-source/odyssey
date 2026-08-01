import { cn } from "@/lib/utils";

export function MeanderDivider({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-4", className)} aria-hidden>
      <span className="h-px w-8 bg-bronze/60" />
      <span className="divider-meander shrink-0" />
      <span className="h-px w-8 bg-bronze/60" />
    </div>
  );
}
