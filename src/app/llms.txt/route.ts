import { renderLlmsIndex } from "@/portfolio/markdown";

export async function GET() {
  return new Response(await renderLlmsIndex(), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
