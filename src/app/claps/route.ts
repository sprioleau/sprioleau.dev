import { NextRequest } from "next/server";
import { devDemoOrigin, readClapOrigin } from "@/utils/clapBeacon";
import {
  hasEdgeConfigWriteCredentials,
  MAX_RECENT_CLAP_ORIGINS,
  readEdgeConfigRecentOrigins,
  saveDevClaps,
  saveDevRecentOrigin,
} from "@/utils/clapsStore";

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  const newClapsTotal = body?.newClapsTotal;

  if (!Number.isSafeInteger(newClapsTotal) || newClapsTotal < 0) {
    return Response.json({ data: null, error: "Invalid clap total" }, {
      status: 400,
    });
  }

  // Approximate city-level origin derived by Vercel from the requester's IP.
  // The IP itself is never read or stored.
  const clapOrigin = readClapOrigin(request.headers);

  if (!hasEdgeConfigWriteCredentials()) {
    // Local dev has no Edge Config credentials; keep the count in memory so
    // previews round-trip. Production always has credentials and never lands
    // here — a misconfigured production deploy keeps failing loudly below.
    if (process.env.NODE_ENV !== "production") {
      saveDevClaps(newClapsTotal);
      const demoOrigin = clapOrigin ?? devDemoOrigin();
      saveDevRecentOrigin(demoOrigin);
      return Response.json({ data: { clapOrigin: demoOrigin }, error: null });
    }
  }

  const requestOptions = {
    method: "PATCH",
    headers: {
      Authorization: `Bearer ${process.env.VERCEL_API_TOKEN}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      items: [
        {
          operation: "update",
          key: "claps",
          value: newClapsTotal,
        },
      ],
    }),
    next: { revalidate: 0 },
  };

  try {
    const response = await fetch(
      `https://api.vercel.com/v1/edge-config/${process.env.EDGE_CONFIG_ID}/items`,
      requestOptions
    );
    if (!response.ok) {
      console.error("Edge Config rejected the clap update", response.status);
      return Response.json({ data: null, error: "Could not save claps" }, { status: 502 });
    }

    // Persist the origin alongside the count so the globe can show recent
    // claps. A failed origin write must not fail the clap save.
    if (clapOrigin) {
      try {
        const existing = await readEdgeConfigRecentOrigins();
        const items = [...existing, clapOrigin].slice(-MAX_RECENT_CLAP_ORIGINS);
        await fetch(
          `https://api.vercel.com/v1/edge-config/${process.env.EDGE_CONFIG_ID}/items`,
          {
            method: "PATCH",
            headers: {
              Authorization: `Bearer ${process.env.VERCEL_API_TOKEN}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              items: [{ operation: "update", key: "clapOrigins", value: items }],
            }),
            next: { revalidate: 0 },
          }
        );
      } catch (originError) {
        console.error("Could not persist the clap origin", originError);
      }
    }

    return Response.json({ data: { clapOrigin }, error: null });
  } catch (caughtError) {
    console.error(caughtError);

    return Response.json({ data: null, error: "Internal server error" }, {
      status: 500,
    });
  }
}
