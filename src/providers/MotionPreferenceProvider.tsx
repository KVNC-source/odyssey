import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

interface MotionPreferenceValue {
  reduced: boolean;
  calmMode: boolean;
  setCalmMode: (value: boolean) => void;
}

const MotionPreferenceContext = createContext<MotionPreferenceValue | null>(null);

export function MotionPreferenceProvider({ children }: { children: ReactNode }) {
  const [osReduced, setOsReduced] = useState(() =>
    typeof window === "undefined"
      ? false
      : window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [calmMode, setCalmMode] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const listener = (event: MediaQueryListEvent) => setOsReduced(event.matches);
    query.addEventListener("change", listener);
    return () => query.removeEventListener("change", listener);
  }, []);

  const value = useMemo(
    () => ({ reduced: osReduced || calmMode, calmMode, setCalmMode }),
    [osReduced, calmMode],
  );

  return (
    <MotionPreferenceContext.Provider value={value}>{children}</MotionPreferenceContext.Provider>
  );
}

export function useMotionPreference() {
  const context = useContext(MotionPreferenceContext);
  if (!context) {
    throw new Error("useMotionPreference must be used within MotionPreferenceProvider");
  }
  return context;
}
