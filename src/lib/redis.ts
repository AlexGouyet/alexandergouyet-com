import { Redis } from "@upstash/redis";

// Vercel's Upstash marketplace integration provisions KV_REST_API_URL / KV_REST_API_TOKEN.
// Same pattern as grill-me-app/src/lib/store.ts.
const restUrl = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL;
const restToken = process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN;

export const redis = restUrl && restToken ? new Redis({ url: restUrl, token: restToken }) : null;
