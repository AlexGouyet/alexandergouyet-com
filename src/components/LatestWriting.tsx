import Link from "next/link";
import { getAllPostsSorted } from "@/lib/posts";
import { recentBuilds } from "@/lib/projects";

/** The three newest posts that aren't already a project tile above. */
export function LatestWriting() {
  const shown = new Set(recentBuilds.map((b) => b.href));
  const latest = getAllPostsSorted()
    .filter((p) => !shown.has(`/blog/${p.slug}`))
    .slice(0, 3);

  return (
    <section className="relative z-10 max-w-5xl mx-auto px-6 py-16 border-t border-[color:var(--border)]">
      <div className="grid md:grid-cols-[180px_1fr] gap-8">
        <div className="text-xs uppercase tracking-[0.2em] text-[color:var(--fg-muted)] font-mono pt-1">
          Writing
        </div>
        <div className="max-w-3xl">
          {latest.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group block border-b border-[color:var(--border)] pb-6 mb-6"
            >
              <div className="text-xs font-mono uppercase tracking-widest text-[color:var(--fg-muted)] mb-2">
                {post.displayDate}
              </div>
              <h3 className="text-lg font-semibold tracking-tight group-hover:text-[color:var(--accent)] transition-colors">
                {post.title}
              </h3>
              <p className="text-sm text-[color:var(--fg-dim)] leading-relaxed mt-1">{post.excerpt || post.subtitle}</p>
            </Link>
          ))}
          <Link href="/blog" className="text-sm text-[color:var(--accent)] hover:underline">
            All writing →
          </Link>
        </div>
      </div>
    </section>
  );
}
