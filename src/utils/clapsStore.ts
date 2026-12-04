// Dev-only fallback for when the Edge Config credentials are not configured
// (local previews have no VERCEL_API_TOKEN / EDGE_CONFIG_*). Production always
// uses real Edge Config and keeps failing loudly if credentials are missing.
// Held on globalThis so Next.js hot reloads don't reset the count.

type ClapsStore = { value: number };

const globalForClaps = globalThis as unknown as { __clapsStore?: ClapsStore };

const store: ClapsStore = (globalForClaps.__clapsStore ??= { value: 0 });

export function readDevClaps(): number {
  return store.value;
}

export function saveDevClaps(newClapsTotal: number): void {
  store.value = newClapsTotal;
}

export function hasEdgeConfigWriteCredentials(): boolean {
  return Boolean(process.env.EDGE_CONFIG_ID && process.env.VERCEL_API_TOKEN);
}

export function hasEdgeConfigReadCredentials(): boolean {
  return Boolean(process.env.EDGE_CONFIG_ID && process.env.EDGE_CONFIG_TOKEN);
}
