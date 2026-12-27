// Page views and Xander-Grills-Me clicks for the last N days (default 7).
//   vercel env pull .env.local          (once)
//   node --env-file=.env.local scripts/stats.mjs 7
import { Redis } from "@upstash/redis";

const url = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL;
const token = process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN;
if (!url || !token) {
  console.error("No store env. Run: vercel env pull .env.local");
  process.exit(1);
}
const redis = new Redis({ url, token });
const day = new Intl.DateTimeFormat("sv-SE", { timeZone: "America/Chicago", dateStyle: "short" });
const days = Number(process.argv[2] ?? 7);

const totals = {};
for (let i = 0; i < days; i++) {
  const counts = (await redis.hgetall(`site:stats:${day.format(Date.now() - i * 864e5)}`)) ?? {};
  for (const [key, n] of Object.entries(counts)) {
    const [event, path] = key.split(" ");
    totals[path] ??= { views: 0, grillClicks: 0 };
    totals[path][event === "view" ? "views" : "grillClicks"] += Number(n);
  }
}
console.log(`Last ${days} days`);
console.table(Object.fromEntries(Object.entries(totals).sort((a, b) => b[1].views - a[1].views)));
