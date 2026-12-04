/**
 * Clap-origin beacon plumbing.
 *
 * A clap's origin is approximate city-level geolocation derived by Vercel from
 * the requester's IP (`x-vercel-ip-city` / `x-vercel-ip-latitude` /
 * `x-vercel-ip-longitude`). Raw IPs are never read or stored.
 */

export type ClapOrigin = {
  latitude: number;
  longitude: number;
  city?: string | null;
};

type HeaderGetter = { get(name: string): string | null };

const CITY_HEADER = "x-vercel-ip-city";
const LATITUDE_HEADER = "x-vercel-ip-latitude";
const LONGITUDE_HEADER = "x-vercel-ip-longitude";

const CITY_DECODE_LABELS: Record<string, string> = {};

/** Decoded Vercel city headers arrive percent-encoded. */
function decodeCity(value: string): string {
  if (CITY_DECODE_LABELS[value]) return CITY_DECODE_LABELS[value];
  try {
    const decoded = decodeURIComponent(value);
    CITY_DECODE_LABELS[value] = decoded;
    return decoded;
  } catch {
    return value;
  }
}

/** Reads the Vercel IP-derived geo headers, or null when absent (e.g. local dev). */
export function readClapOrigin(headers: HeaderGetter): ClapOrigin | null {
  const latitude = Number.parseFloat(headers.get(LATITUDE_HEADER) ?? "");
  const longitude = Number.parseFloat(headers.get(LONGITUDE_HEADER) ?? "");

  if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) return null;

  const city = headers.get(CITY_HEADER);
  return {
    latitude,
    longitude,
    city: city ? decodeCity(city) : null,
  };
}

/**
 * Dev previews don't run on Vercel, so the IP-derived geo headers never exist
 * there. Varying demo origins keep the globe roll demonstrable without
 * touching the production path, which always uses the real headers.
 */
const DEV_DEMO_ORIGINS: ClapOrigin[] = [
  { latitude: 37.7749, longitude: -122.4194, city: "San Francisco (dev demo)" },
  { latitude: 40.7128, longitude: -74.006, city: "New York (dev demo)" },
  { latitude: 51.5074, longitude: -0.1278, city: "London (dev demo)" },
  { latitude: 35.6762, longitude: 139.6503, city: "Tokyo (dev demo)" },
  { latitude: -23.5505, longitude: -46.6333, city: "São Paulo (dev demo)" },
  { latitude: -33.8688, longitude: 151.2093, city: "Sydney (dev demo)" },
];

export function devDemoOrigin(): ClapOrigin {
  return DEV_DEMO_ORIGINS[Math.floor(Math.random() * DEV_DEMO_ORIGINS.length)];
}

const BEACON_EVENT = "spdev:clap-beacon";

export type ClapBeaconDetail = ClapOrigin | null;

export function emitClapBeacon(detail: ClapBeaconDetail) {
  window.dispatchEvent(new CustomEvent<ClapBeaconDetail>(BEACON_EVENT, { detail }));
}

export function onClapBeacon(handler: (detail: ClapBeaconDetail) => void): () => void {
  const listener = (event: Event) => handler((event as CustomEvent<ClapBeaconDetail>).detail);
  window.addEventListener(BEACON_EVENT, listener);
  return () => window.removeEventListener(BEACON_EVENT, listener);
}

/**
 * Test-only escape hatch: `?clap-geo=lat,lon` on the page URL forces a beacon
 * origin where Vercel headers are unavailable (local dev).
 */
export function readClapGeoOverride(search: string): ClapOrigin | null {
  const raw = new URLSearchParams(search).get("clap-geo");
  if (!raw) return null;

  const [lat, lon] = raw.split(",").map((value) => Number.parseFloat(value));
  if (!Number.isFinite(lat) || !Number.isFinite(lon)) return null;

  return { latitude: lat, longitude: lon, city: null };
}
