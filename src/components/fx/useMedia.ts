"use client";

import { useSyncExternalStore } from "react";

/**
 * Subscribe to a CSS media query without setState-in-effect.
 * `serverValue` is used during SSR/static export and the first hydration pass.
 */
export function useMediaQuery(query: string, serverValue = false): boolean {
  return useSyncExternalStore(
    (onChange) => {
      const mql = window.matchMedia(query);
      mql.addEventListener("change", onChange);
      return () => mql.removeEventListener("change", onChange);
    },
    () => window.matchMedia(query).matches,
    () => serverValue
  );
}

/** True when the user asked the OS to reduce motion. SSR assumes reduced (safe default). */
export function useReducedMotion(): boolean {
  return useMediaQuery("(prefers-reduced-motion: reduce)", true);
}

/** True for a precise hovering pointer (mouse / trackpad). SSR assumes false (touch-safe). */
export function useFinePointer(): boolean {
  return useMediaQuery("(hover: hover) and (pointer: fine)", false);
}

/** Pointer effects run only with a fine pointer and no reduced-motion preference. */
export function usePointerFx(): boolean {
  const reduced = useReducedMotion();
  const fine = useFinePointer();
  return fine && !reduced;
}
