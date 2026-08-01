import { Feather, Waves } from "lucide-react";
import { useMotionPreference } from "@/providers/MotionPreferenceProvider";
import { cn } from "@/lib/utils";

export function CalmModeToggle() {
  const { calmMode, setCalmMode } = useMotionPreference();

  return (
    <button
      type="button"
      onClick={() => setCalmMode(!calmMode)}
      aria-pressed={calmMode}
      className={cn(
        "fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full border px-4 py-2.5",
        "font-label text-[0.65rem] tracking-[0.2em] uppercase backdrop-blur-md transition-colors duration-500",
        "border-olympian-gold/30 bg-deep-shadow/60 text-moon-silver hover:border-olympian-gold/70",
      )}
    >
      {calmMode ? <Feather size={14} /> : <Waves size={14} />}
      {calmMode ? "Stillness" : "Calm Mode"}
    </button>
  );
}
