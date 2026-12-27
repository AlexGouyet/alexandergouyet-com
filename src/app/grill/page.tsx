import type { Metadata } from "next";
import Link from "next/link";
import { GrillMeLink } from "@/components/Track";
import { SITE_URL } from "@/lib/site";

const title = "Xander-Grills-Me: got an app idea?";
const description =
  "Pitch it in one sentence. Get asked one question at a time until it's a real spec with mockups.";

// The link to text people. Its opengraph-image is the thumbnail they see.
export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, url: `${SITE_URL}/grill`, siteName: "Alexander Gouyet", type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

export default function GrillPage() {
  return (
    <main className="relative z-10 flex-1 w-full max-w-3xl mx-auto px-6 py-16 flex flex-col justify-center min-h-[90vh]">
      <div className="text-xs font-mono uppercase tracking-widest text-[color:var(--accent)] mb-6">
        Xander-Grills-Me
      </div>
      <h1 className="text-5xl md:text-7xl font-semibold tracking-tight leading-[1.05] mb-6">
        Got an app idea?
      </h1>
      <p className="text-lg md:text-xl text-[color:var(--fg-dim)] leading-relaxed mb-10 max-w-xl">
        {description}
      </p>
      <GrillMeLink className="self-start rounded-full px-7 py-3.5 text-base font-semibold bg-[color:var(--accent)] text-[#0a0a0b] hover:opacity-90 transition-opacity">
        Grill my idea →
      </GrillMeLink>
      <Link
        href="/"
        className="mt-16 self-start text-sm text-[color:var(--fg-muted)] hover:text-[color:var(--accent)] transition-colors"
      >
        Built by Alexander Gouyet
      </Link>
    </main>
  );
}
