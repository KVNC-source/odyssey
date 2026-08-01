import Lenis from "lenis";
import { ensureGsapRegistered, ScrollTrigger } from "./gsapContext";

let lenis: Lenis | null = null;
let rafId: number | null = null;

export function initScrollEngine(reduced: boolean) {
  ensureGsapRegistered();

  if (lenis) {
    lenis.destroy();
    lenis = null;
  }
  if (rafId !== null) {
    cancelAnimationFrame(rafId);
    rafId = null;
  }

  if (reduced) {
    ScrollTrigger.defaults({ scrub: false });
    return () => {};
  }

  lenis = new Lenis({
    duration: 1.4,
    easing: (t) => 1 - Math.pow(1 - t, 3),
    wheelMultiplier: 0.75,
    touchMultiplier: 1,
  });

  lenis.on("scroll", ScrollTrigger.update);

  function raf(time: number) {
    lenis?.raf(time);
    rafId = requestAnimationFrame(raf);
  }
  rafId = requestAnimationFrame(raf);

  ScrollTrigger.scrollerProxy(document.body, {
    scrollTop(value) {
      if (!lenis) return window.scrollY;
      if (value !== undefined) {
        lenis.scrollTo(value, { immediate: true });
      }
      return lenis.scroll;
    },
    getBoundingClientRect() {
      return { top: 0, left: 0, width: window.innerWidth, height: window.innerHeight };
    },
  });

  return () => {
    lenis?.destroy();
    lenis = null;
    if (rafId !== null) cancelAnimationFrame(rafId);
    rafId = null;
  };
}

export function getLenis() {
  return lenis;
}

export function scrollToTarget(target: string | HTMLElement) {
  if (lenis) {
    lenis.scrollTo(target, { duration: 1.8, easing: (t) => 1 - Math.pow(1 - t, 3) });
  } else {
    const el = typeof target === "string" ? document.querySelector(target) : target;
    el?.scrollIntoView({ behavior: "smooth" });
  }
}
