export const EASE = {
  temple: "cubic-bezier(0.22, 1, 0.36, 1)",
  page: "cubic-bezier(0.4, 0, 0.2, 1)",
  drift: "cubic-bezier(0.45, 0, 0.15, 1)",
} as const;

export const DURATION = {
  fast: 0.4,
  medium: 0.9,
  slow: 1.6,
  glacial: 2.6,
} as const;

export const GSAP_EASE = {
  temple: "power2.out",
  page: "power1.inOut",
  drift: "sine.inOut",
} as const;
