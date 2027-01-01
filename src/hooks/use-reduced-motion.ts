"use client";

import { useReducedMotion as useMotionPreference } from "motion/react";

function useReducedMotion(): boolean {
  const prefersReducedMotion = useMotionPreference();
  return prefersReducedMotion ?? true;
}

export default useReducedMotion;
