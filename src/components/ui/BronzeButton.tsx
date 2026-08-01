import { type ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface BronzeButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "solid" | "outline";
}

export function BronzeButton({ className, variant = "outline", children, ...props }: BronzeButtonProps) {
  return (
    <button
      className={cn(
        "group relative inline-flex items-center gap-3 overflow-hidden rounded-sm px-8 py-3.5",
        "font-label text-xs tracking-[0.25em] uppercase transition-all duration-500 ease-out",
        "border border-olympian-gold/50 text-temple-stone",
        "hover:border-olympian-gold hover:-translate-y-0.5 hover:shadow-[0_8px_30px_rgba(201,162,74,0.25)]",
        variant === "solid" && "bg-bronze/30",
        className,
      )}
      {...props}
    >
      <span
        aria-hidden
        className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-olympian-gold/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
      />
      <span className="relative">{children}</span>
    </button>
  );
}
