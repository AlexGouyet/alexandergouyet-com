"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { work } from "@/lib/work";
import { TiltCard } from "@/components/TiltCard";

export function WorkGrid() {
  return (
    <section className="relative z-10 max-w-5xl mx-auto px-6 py-16 border-t border-[color:var(--border)]">
      <div className="grid gap-4 md:grid-cols-2">
        {work.map((p, i) => (
          <motion.div
            key={p.href}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.45, delay: i * 0.05, ease: "easeOut" }}
          >
            <TiltCard className="h-full">
            <Link
              href={p.href}
              className="group relative block h-full rounded-2xl border border-[color:var(--border)] bg-[color:var(--bg-card)] overflow-hidden transition-all hover:border-[color:var(--fg-muted)] hover:bg-[color:var(--bg-raised)] hover:shadow-[0_30px_60px_-25px_rgba(0,0,0,0.8)]"
              style={
                {
                  "--card-accent": p.accent,
                } as React.CSSProperties
              }
            >
              {/* Cursor-following accent glow */}
              <span
                aria-hidden
                className="pointer-events-none absolute inset-0 z-20 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{
                  background:
                    "radial-gradient(420px circle at var(--mx,50%) var(--my,50%), color-mix(in srgb, var(--card-accent) 22%, transparent), transparent 60%)",
                }}
              />
              {p.hero ? (
                <div className="relative aspect-[16/10] overflow-hidden bg-[color:var(--bg-raised)]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    loading="lazy"
                    src={p.hero}
                    alt={p.title}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                </div>
              ) : (
                <div className="relative aspect-[16/10] bg-gradient-to-br from-[color:var(--bg-raised)] to-[color:var(--bg-card)] flex items-center justify-center overflow-hidden">
                  <span className="text-7xl opacity-40 group-hover:scale-110 transition-transform duration-500">
                    {p.emoji}
                  </span>
                </div>
              )}
              <div className="p-6">
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div className="flex items-start gap-2.5">
                    <div>
                      <h2 className="text-lg font-semibold tracking-tight leading-snug group-hover:text-[color:var(--card-accent)] transition-colors">
                        {p.title}
                      </h2>
                      {p.brand && (
                        <div className="text-[11px] font-mono text-[color:var(--fg-muted)] tracking-wide mt-0.5 uppercase">
                          {p.brand}
                        </div>
                      )}
                    </div>
                  </div>
                  <span className="text-xs font-mono text-[color:var(--fg-muted)] whitespace-nowrap pt-1">
                    {p.year}
                  </span>
                </div>
                <p className="text-sm text-[color:var(--fg-dim)] leading-relaxed mt-3">
                  {p.summary}
                </p>
              </div>
            </Link>
            </TiltCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
