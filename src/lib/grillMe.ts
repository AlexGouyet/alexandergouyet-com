import type { Section } from "@/lib/projects";

export const GRILL_ME_URL = "https://grill.alexandergouyet.com";

export type GrillMeCopy = {
  /** Headline. Tie it to what the reader just read. */
  hook: string;
  /** One or two sentences on what Xander-Grills-Me does for them. */
  line: string;
};

/** Used on the homepage and on any post without its own `grillMe` copy. */
export const DEFAULT_GRILL_ME: GrillMeCopy = {
  hook: "Got an app idea you keep putting off?",
  line: "Pitch it in one sentence. Xander-Grills-Me, an app I built, asks you one question at a time until it's a real spec with mockups.",
};

/** How far from the exact middle (as a share of the text) a section break can be and still win. */
const SECTION_BREAK_WINDOW = 0.15;

const isHeading = (s: Section) => s.type === "h2" || s.type === "h3";
const isText = (s: Section) => s.type === "p" || s.type === "italic-p";

function textLength(s: Section): number {
  if ("text" in s) return s.text.length;
  if (s.type === "list") return s.items.join("").length;
  return 0;
}

/**
 * Index of the section the mid-post card goes in front of. Prefers the break
 * before an h2 near the middle of the text, then the closest gap that leads
 * into a paragraph, so the card never splits a heading from its section or a
 * paragraph from its image. Returns -1 if the post has no such gap.
 */
export function middleOfPost(body: Section[]): number {
  const total = body.reduce((sum, s) => sum + textLength(s), 0);
  if (total === 0) return -1;

  let before = 0;
  let sectionBreak = { index: -1, distance: SECTION_BREAK_WINDOW };
  let gap = { index: -1, distance: Infinity };

  body.forEach((section, i) => {
    const distance = Math.abs(before / total - 0.5);
    if (i > 0 && !isHeading(body[i - 1])) {
      if (section.type === "h2" && distance <= sectionBreak.distance) {
        sectionBreak = { index: i, distance };
      }
      if ((isText(section) || section.type === "h2") && distance < gap.distance) {
        gap = { index: i, distance };
      }
    }
    before += textLength(section);
  });

  return sectionBreak.index !== -1 ? sectionBreak.index : gap.index;
}
