import type { MetadataRoute } from "next";
import { getPost } from "@/lib/posts";
import { PUBLIC_PATHS, SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return PUBLIC_PATHS.map((path) => {
    const post = path.startsWith("/blog/") ? getPost(path.slice("/blog/".length)) : undefined;
    return {
      url: path === "/" ? SITE_URL : `${SITE_URL}${path}`,
      ...(post && { lastModified: post.date }),
    };
  });
}
