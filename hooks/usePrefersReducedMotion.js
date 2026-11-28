"use client";

import { useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(onChange) {
  const mediaQuery = window.matchMedia(QUERY);
  mediaQuery.addEventListener("change", onChange);
  return () => mediaQuery.removeEventListener("change", onChange);
}

function getShouldReduceMotion() {
  return window.matchMedia(QUERY).matches;
}

function getServerShouldReduceMotion() {
  /*
    Avoid animations until the browser preference is available.
  */
  return true;
}

export default function usePrefersReducedMotion() {
  return useSyncExternalStore(subscribe, getShouldReduceMotion, getServerShouldReduceMotion);
}
