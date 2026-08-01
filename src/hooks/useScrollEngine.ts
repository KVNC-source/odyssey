import { useEffect } from "react";
import { initScrollEngine } from "@/motion/scroll";
import { useReducedMotion } from "./useReducedMotion";

export function useScrollEngine() {
  const reduced = useReducedMotion();

  useEffect(() => {
    const cleanup = initScrollEngine(reduced);
    return cleanup;
  }, [reduced]);
}
