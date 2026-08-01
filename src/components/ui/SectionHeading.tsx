import { cn } from "@/lib/utils";
import { MeanderDivider } from "./MeanderDivider";

interface SectionHeadingProps {
  label: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
}

export function SectionHeading({
  label,
  title,
  description,
  align = "center",
  tone = "light",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-5",
        align === "center" ? "items-center text-center" : "items-start text-left",
        className,
      )}
    >
      <span
        className={cn(
          "font-label text-xs tracking-[0.35em] uppercase",
          tone === "light" ? "text-olympian-gold/90" : "text-bronze",
        )}
      >
        {label}
      </span>
      <h2
        className={cn(
          "font-engraved text-4xl sm:text-5xl md:text-6xl",
          tone === "light" ? "text-temple-stone" : "text-aegean-night",
        )}
      >
        {title}
      </h2>
      <MeanderDivider />
      {description && (
        <p
          className={cn(
            "font-serif max-w-2xl text-lg leading-relaxed italic sm:text-xl",
            tone === "light" ? "text-moon-silver" : "text-bronze",
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
