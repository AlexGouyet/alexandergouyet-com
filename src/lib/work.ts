import { getAllPostsSorted } from "@/lib/posts";
import { projects } from "@/lib/projects";

export type WorkItem = {
  href: string;
  title: string;
  brand?: string;
  year: string;
  summary: string;
  accent: string;
  hero?: string;
  emoji?: string;
};

/**
 * Everything on the homepage, newest first, in one list. Posts sort themselves
 * by date, so a new post shows up at the top without touching this file. The
 * older case studies all predate the first post and keep their order.
 */
export const work: WorkItem[] = [
  ...getAllPostsSorted().map((p) => ({
    href: `/blog/${p.slug}`,
    title: p.title,
    year: p.date.slice(0, 4),
    summary: p.excerpt || p.subtitle || "",
    accent: "#f97316",
    hero: p.hero,
    emoji: p.emoji,
  })),
  ...projects.map((p) => ({
    href: `/projects/${p.slug}`,
    title: p.title,
    brand: p.brand,
    year: p.year,
    summary: p.tagline,
    accent: p.accent,
    hero: p.hero,
    emoji: p.emoji,
  })),
];
