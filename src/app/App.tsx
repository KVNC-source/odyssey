import { lazy, Suspense } from "react";
import { MotionPreferenceProvider } from "@/providers/MotionPreferenceProvider";
import { useScrollEngine } from "@/hooks/useScrollEngine";
import { CalmModeToggle } from "@/components/ui/CalmModeToggle";

const Hero = lazy(() => import("@/sections/Hero"));
const Lovers = lazy(() => import("@/sections/Lovers"));
const Journey = lazy(() => import("@/sections/Journey"));
const Temple = lazy(() => import("@/sections/Temple"));
const Loom = lazy(() => import("@/sections/Loom"));
const Journal = lazy(() => import("@/sections/Journal"));
const SiteFooter = lazy(() => import("@/sections/Footer"));

function JourneyBody() {
  useScrollEngine();

  return (
    <main className="bg-aegean-night">
      <Suspense fallback={<div className="h-screen bg-aegean-night" />}>
        <Hero />
      </Suspense>
      <Suspense fallback={null}>
        <Lovers />
      </Suspense>
      <Suspense fallback={null}>
        <Journey />
      </Suspense>
      <Suspense fallback={null}>
        <Temple />
      </Suspense>
      <Suspense fallback={null}>
        <Loom />
      </Suspense>
      <Suspense fallback={null}>
        <Journal />
      </Suspense>
      <Suspense fallback={null}>
        <SiteFooter />
      </Suspense>
      <CalmModeToggle />
    </main>
  );
}

function App() {
  return (
    <MotionPreferenceProvider>
      <JourneyBody />
    </MotionPreferenceProvider>
  );
}

export default App;
