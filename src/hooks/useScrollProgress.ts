import { useEffect, useRef, useState, type RefObject } from "react";
import { ensureGsapRegistered, ScrollTrigger } from "@/motion/gsapContext";

export function useScrollProgress<T extends HTMLElement>(
  ref: RefObject<T | null>,
  options?: { start?: string; end?: string },
) {
  const [progress, setProgress] = useState(0);
  const optionsRef = useRef(options);
  optionsRef.current = options;

  useEffect(() => {
    if (!ref.current) return;
    ensureGsapRegistered();

    const trigger = ScrollTrigger.create({
      trigger: ref.current,
      start: optionsRef.current?.start ?? "top top",
      end: optionsRef.current?.end ?? "bottom bottom",
      scrub: true,
      onUpdate: (self) => setProgress(self.progress),
    });

    return () => trigger.kill();
  }, [ref]);

  return progress;
}
