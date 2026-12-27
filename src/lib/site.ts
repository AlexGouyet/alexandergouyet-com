import { posts } from "@/lib/posts";
import { projects } from "@/lib/projects";

export const SITE_URL = "https://alexandergouyet.com";

/** Every page worth indexing and counting. */
export const PUBLIC_PATHS: string[] = [
  "/",
  "/grill",
  ...posts.map((p) => `/blog/${p.slug}`),
  ...projects.map((p) => `/projects/${p.slug}`),
];
