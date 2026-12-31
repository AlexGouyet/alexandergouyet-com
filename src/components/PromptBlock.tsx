"use client";

import { useState } from "react";
import { buildClaudeUrl } from "@/components/PromptYourClaude";

type Props = {
  /** Full prompt text (read from /public at build time). */
  prompt: string;
  /** Public path of the raw prompt file, e.g. "/prompts/bring-a-place-back.md". */
  href: string;
  /** What the reader is making, used in the short Claude link. */
  subject: string;
  /** Short version: headline and one line, with the prompt text folded away. */
  card?: { title: string; line: string };
};

/** A prompt shown inside a post, with one big Copy button. Works with any AI app. */
export function PromptBlock({ prompt, href, subject, card }: Props) {
  const [label, setLabel] = useState("Copy the prompt");
  const { url } = buildClaudeUrl(prompt, href, subject);

  async function copy() {
    try {
      await navigator.clipboard.writeText(prompt);
      setLabel("Copied. Now paste it into your AI");
    } catch {
      setLabel("Couldn't copy. Open the full text instead");
    }
    window.setTimeout(() => setLabel("Copy the prompt"), 4000);
  }

  return (
    <div className="my-8 rounded-xl border border-[color:var(--accent)] bg-[color:var(--bg-card)] overflow-hidden">
      {card ? (
        <div className="px-5 pt-5">
          <p className="text-lg font-semibold text-[color:var(--fg)]">{card.title}</p>
          <p className="mt-1 text-[15px] leading-relaxed text-[color:var(--fg-dim)]">{card.line}</p>
        </div>
      ) : (
        <pre
          tabIndex={0}
          aria-label="The prompt"
          className="max-h-80 overflow-y-auto whitespace-pre-wrap break-words p-5 text-[13px] leading-relaxed font-mono text-[color:var(--fg-dim)]"
        >
          {prompt}
        </pre>
      )}
      <div className={`flex flex-wrap items-center gap-x-5 gap-y-3 ${card ? "p-5" : "p-4 border-t border-[color:var(--border)]"}`}>
        <button
          type="button"
          onClick={copy}
          aria-live="polite"
          className="rounded-full bg-[color:var(--accent)] text-[#0a0a0b] px-5 py-2.5 text-sm font-semibold hover:opacity-90 transition-opacity"
        >
          {label}
        </button>
        <a href={url} onClick={copy} target="_blank" rel="noreferrer" className="text-sm text-[color:var(--fg)] hover:text-[color:var(--accent)]">
          Open in Claude →
        </a>
        <a href={href} target="_blank" rel="noreferrer" className="text-sm text-[color:var(--fg)] hover:text-[color:var(--accent)]">
          Full text →
        </a>
      </div>
    </div>
  );
}
