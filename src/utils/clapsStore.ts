// Dev-only fallback for when the Edge Config credentials are not configured
// (local previews have no VERCEL_API_TOKEN / EDGE_CONFIG_*). Production always
// uses real Edge Config and keeps failing loudly if credentials are missing.
// Held on globalThis so Next.js hot reloads don't reset the count.

import type { ClapOrigin } from "./clapBeacon";

type ClapsStore = { value: number; recentOrigins: ClapOrigin[] };

const globalForClaps = globalThis as unknown as { __clapsStore?: ClapsStore };

const store: ClapsStore = (globalForClaps.__clapsStore ??= { value: 0, recentOrigins: [] });

/** How many recent clap origins the globe keeps on screen. */
export const MAX_RECENT_CLAP_ORIGINS = 100;

export function readDevClaps(): number {
  return store.value;
}

export function saveDevClaps(newClapsTotal: number): void {
  store.value = newClapsTotal;
}

export function readDevRecentOrigins(): ClapOrigin[] {
  return store.recentOrigins;
}

export function saveDevRecentOrigin(origin: ClapOrigin): void {
  store.recentOrigins = [...store.recentOrigins, origin].slice(-MAX_RECENT_CLAP_ORIGINS);
}

function isClapOrigin(value: unknown): value is ClapOrigin {
  if (typeof value !== "object" || value === null) return false;
  const candidate = value as Record<string, unknown>;
  return (
    typeof candidate.latitude === "number" &&
    Number.isFinite(candidate.latitude) &&
    typeof candidate.longitude === "number" &&
    Number.isFinite(candidate.longitude)
  );
}

/** Reads the stored recent origins from Edge Config; [] when unconfigured. */
export async function readEdgeConfigRecentOrigins(): Promise<ClapOrigin[]> {
  const id = process.env.EDGE_CONFIG_ID;
  const token = process.env.EDGE_CONFIG_TOKEN;
  if (!id || !token) return [];

  const url = new URL(`https://edge-config.vercel.com/${id}/item/clapOrigins`);
  url.searchParams.set("token", token);

  const response = await fetch(url, { next: { revalidate: 0 } });
  if (!response.ok) {
    throw new Error(`Could not read recent clap origins (${response.status})`);
  }

  const data: unknown = await response.json();
  return Array.isArray(data) ? data.filter(isClapOrigin).slice(-MAX_RECENT_CLAP_ORIGINS) : [];
}

export function hasEdgeConfigWriteCredentials(): boolean {
  return Boolean(process.env.EDGE_CONFIG_ID && process.env.VERCEL_API_TOKEN);
}

export function hasEdgeConfigReadCredentials(): boolean {
  return Boolean(process.env.EDGE_CONFIG_ID && process.env.EDGE_CONFIG_TOKEN);
}
