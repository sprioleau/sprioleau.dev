"use client";

import { useSyncExternalStore } from "react";

type Breakpoints = {
  sm: number;
  md: number;
  lg: number;
};

export const breakpoints: Breakpoints = {
  sm: 600,
  md: 900,
  lg: 1200,
};

function getBreakPoint(windowWidth: number | undefined, breakpoints: Breakpoints) {
  if (!windowWidth) return "xlg";
  if (windowWidth < breakpoints.sm) return "sm";
  if (windowWidth < breakpoints.md) return "md";
  if (windowWidth < breakpoints.lg) return "lg";
  return "xlg";
}

function subscribe(onChange: () => void) {
  window.addEventListener("resize", onChange);
  return () => window.removeEventListener("resize", onChange);
}

function getWindowWidth() {
  return window.innerWidth;
}

function getServerWindowWidth(): undefined {
  return undefined;
}

export default function useWindowSize() {
  const windowSize = useSyncExternalStore(subscribe, getWindowWidth, getServerWindowWidth);
  const breakpoint = windowSize === undefined ? "" : getBreakPoint(windowSize, breakpoints);

  return { windowSize, breakpoint };
}
