import { Fragment } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { posts, getPost } from "@/lib/posts";
import { Footer } from "@/components/Footer";
import { SectionBlock } from "@/components/SectionBlock";
import { GrillMeCard } from "@/components/GrillMeCard";
import { middleOfPost } from "@/lib/grillMe";
import { PromptYourClaude } from "@/components/PromptYourClaude";
import { readFileSync } from "node:fs";
import path from "node:path";
import { SignupForm } from "@/components/SignupForm";
import { QrCodes } from "@/components/QrCodes";
import { QR_ITEMS } from "@/lib/qr";

const SITE_URL = "https://alexandergouyet.com";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};

  const title = `${post.title} — Alexander Gouyet`;
  const description = post.excerpt || post.subtitle || "";
  const hero = post.hero
    ? `${SITE_URL}${post.hero}`
    : `${SITE_URL}/icon-512.png`;
  const url = `${SITE_URL}/blog/${post.slug}`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url,
      siteName: "Alexander Gouyet",
      type: "article",
      publishedTime: post.date,
      images: [
        {
          url: hero,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [hero],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const masterPrompt = post.masterPrompt
    ? readFileSync(path.join(process.cwd(), "public", post.masterPrompt.href), "utf8")
    : null;
  const grillMeIndex = middleOfPost(post.body);

  return (
    <main className="relative z-10 flex-1 w-full">
      {post.masterPrompt && masterPrompt && (
        <PromptYourClaude
          prompt={masterPrompt}
          href={post.masterPrompt.href}
          subject={post.masterPrompt.subject}
          label={post.masterPrompt.label}
        />
      )}
      <article className="max-w-3xl mx-auto px-6 pt-16 pb-20">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[color:var(--fg-muted)] hover:text-[color:var(--accent)] transition-colors mb-10"
        >
          ← All writing
        </Link>

        <div className="flex items-center gap-3 mb-4 text-xs font-mono uppercase tracking-widest text-[color:var(--fg-muted)]">
          <span>{post.displayDate}</span>
          {post.readingTime && <span>· {post.readingTime}</span>}
        </div>

        <h1 className="text-4xl md:text-5xl font-semibold tracking-tight mb-4 leading-[1.1]">
          {post.emoji && <span className="mr-3">{post.emoji}</span>}
          {post.title}
        </h1>

        {post.subtitle && (
          <p className="text-lg md:text-xl text-[color:var(--fg-dim)] italic leading-relaxed mb-10">
            {post.subtitle}
          </p>
        )}

        {post.hero && (
          <figure className="my-10">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={post.hero}
              alt={post.title}
              className="w-full max-h-[600px] object-contain mx-auto rounded-xl border border-[color:var(--border)]"
            />
          </figure>
        )}

        {post.masterPrompt && <SignupForm source={`${post.slug}-top`} />}

        <div className="border-t border-[color:var(--border)] pt-8">
          {post.body.map((section, i) => (
            <Fragment key={i}>
              {i === grillMeIndex && <GrillMeCard copy={post.grillMe} className="my-12" />}
              <SectionBlock section={section} />
            </Fragment>
          ))}
        </div>

        {post.masterPrompt && (
          <>
            <SignupForm source={`${post.slug}-bottom`} />
            <section className="mt-12 pt-8 border-t border-[color:var(--border)]">
              <div className="flex items-baseline justify-between mb-6">
                <h2 className="text-2xl font-semibold tracking-tight">Scan to share</h2>
                <Link
                  href="/qr"
                  className="text-xs font-mono uppercase tracking-widest text-[color:var(--fg-muted)] hover:text-[color:var(--accent)]"
                >
                  Full screen →
                </Link>
              </div>
              <QrCodes items={QR_ITEMS} />
            </section>
          </>
        )}
      </article>

      <Footer />
    </main>
  );
}
