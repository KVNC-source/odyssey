import { useMotionPreference } from "@/providers/MotionPreferenceProvider";

export function useReducedMotion() {
  return useMotionPreference().reduced;
}
