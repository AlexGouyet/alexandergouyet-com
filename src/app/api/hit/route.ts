import { redis } from "@/lib/redis";
import { PUBLIC_PATHS } from "@/lib/site";

const paths = new Set(PUBLIC_PATHS);
const day = new Intl.DateTimeFormat("sv-SE", { timeZone: "America/Chicago", dateStyle: "short" });

/** Adds one to today's count for a page view or a Xander-Grills-Me click. Read with scripts/stats.mjs. */
export async function POST(request: Request) {
  // Preview deployments share the store, so only the live site counts.
  if (redis && process.env.VERCEL_ENV === "production") {
    try {
      const { event, path } = await request.json();
      if ((event === "view" || event === "grill") && paths.has(path)) {
        await redis.hincrby(`site:stats:${day.format(new Date())}`, `${event} ${path}`, 1);
      }
    } catch {
      // A lost count is fine. Never surface it to the visitor.
    }
  }
  return new Response(null, { status: 204 });
}
