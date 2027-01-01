import type { Transition } from "motion/react";

export const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

export const CAMPAIGN_MOTION = {
  duration: 0.75,
  distance: 14,

  delays: {
    label: 0,
    headline: 0.12,
    accent: 0.24,
    divider: 0.36,
    description: 0.42,
    cta: 0.54,
  },
} as const;

export function editorialTransition(delay = 0): Transition {
  return {
    duration: CAMPAIGN_MOTION.duration,
    delay,
    ease: [...EDITORIAL_EASE],
  };
}
