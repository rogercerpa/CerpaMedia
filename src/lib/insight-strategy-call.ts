import { LAUNCH_GUARANTEE_ARTICLE_LINE } from "./launch-copy";
import { creditCoversThreeOffers, STRATEGY_CALL_CREDIT_LINE } from "./offers";

export const INSIGHT_STRATEGY_CALL_KEY = "insight-strategy-call";
export const STRATEGY_CALL_HREF = "/consult";
export const STRATEGY_CALL_BUTTON_LABEL = "Book a call";
export const STRATEGY_CALL_LEAD = "Book your strategy call today.";
export const STRATEGY_CALL_INLINE_LABEL = "book a call";

export type InsightStrategyCallCopy = {
  headline: string;
  creditLine: string;
  buttonLabel: string;
};

export const DEFAULT_INSIGHT_STRATEGY_CALL: InsightStrategyCallCopy = {
  headline: "Leave with a 1-page AI teammate plan for your business",
  creditLine: STRATEGY_CALL_CREDIT_LINE,
  buttonLabel: STRATEGY_CALL_BUTTON_LABEL,
};

const SIZE_FRAMING = /\bsmbs?\b|small[\s-]business(?:es)?/i;
const STREET_ADDRESS =
  /\b\d{1,6}\s+[a-z0-9.'’-]+\s+(street|st|avenue|ave|road|rd|boulevard|blvd|lane|ln|drive|dr|court|ct|way|place|pl)\b\.?/i;
const PRICE_MENTION = /\$\s*\d|\b\d+\s*dollars?\b/i;

export function copyViolatesPublicRules(text: string): string | null {
  if (SIZE_FRAMING.test(text)) {
    return "Say business owners, or you and your team. Don't say small business or SMB.";
  }
  if (STREET_ADDRESS.test(text)) {
    return "Don't include a street address.";
  }
  if (PRICE_MENTION.test(text)) {
    return "Don't mention a price in this box.";
  }
  return null;
}

function cleanText(value: unknown, max: number): string | null {
  if (typeof value !== "string") return null;
  const text = value.trim().replace(/\s+/g, " ");
  if (!text || text.length > max) return null;
  if (copyViolatesPublicRules(text)) return null;
  return text;
}

export function sanitizeInsightStrategyCallCopy(input: unknown): InsightStrategyCallCopy {
  const raw = input && typeof input === "object" ? (input as Record<string, unknown>) : {};
  const headline = cleanText(raw.headline, 160) ?? DEFAULT_INSIGHT_STRATEGY_CALL.headline;
  let creditLine = cleanText(raw.creditLine, 400) ?? DEFAULT_INSIGHT_STRATEGY_CALL.creditLine;
  if (!creditCoversThreeOffers(creditLine)) {
    creditLine = DEFAULT_INSIGHT_STRATEGY_CALL.creditLine;
  }
  return {
    headline,
    creditLine,
    buttonLabel: STRATEGY_CALL_BUTTON_LABEL,
  };
}

export function validateInsightStrategyCallCopy(
  input: unknown
): { ok: true; value: InsightStrategyCallCopy } | { ok: false; error: string } {
  const raw = input && typeof input === "object" ? (input as Record<string, unknown>) : null;
  if (!raw) return { ok: false, error: "Enter the headline and credit line." };

  const fields: Array<[string, unknown, number]> = [
    ["Headline", raw.headline, 160],
    ["Credit line", raw.creditLine, 400],
  ];
  const cleaned: Record<string, string> = {};
  for (const [label, value, max] of fields) {
    if (typeof value !== "string" || !value.trim()) {
      return { ok: false, error: `${label} is required.` };
    }
    const text = value.trim().replace(/\s+/g, " ");
    if (text.length > max) {
      return { ok: false, error: `${label} must be ${max} characters or fewer.` };
    }
    const violation = copyViolatesPublicRules(text);
    if (violation) return { ok: false, error: `${label}: ${violation}` };
    cleaned[label] = text;
  }

  if (!creditCoversThreeOffers(cleaned["Credit line"])) {
    return {
      ok: false,
      error:
        "Credit line must say the call fee counts toward Easy to Find, Quick to Answer and Simple to Run.",
    };
  }

  return {
    ok: true,
    value: {
      headline: cleaned.Headline,
      creditLine: cleaned["Credit line"],
      buttonLabel: STRATEGY_CALL_BUTTON_LABEL,
    },
  };
}

export function reactNodeText(node: unknown): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(reactNodeText).join("");
  if (node && typeof node === "object" && "props" in node) {
    const props = (node as { props?: { children?: unknown } }).props;
    return reactNodeText(props?.children);
  }
  return "";
}

const OFFER_PRICE = /\$\s*(?:99|149|799|1,199)\b/;

export function consultPath(href: string | undefined): boolean {
  if (!href) return false;
  const path = href
    .trim()
    .replace(/^https?:\/\/(?:www\.)?cerpamedia\.com/i, "")
    .split("#")[0]
    ?.split("?")[0] ?? "";
  return path === STRATEGY_CALL_HREF || path === `${STRATEGY_CALL_HREF}/`;
}

/** In-article or CMS labels that still name the strategy-call price. */
export function isInBodyStrategyCallLink(href: string | undefined, text: string): boolean {
  if (!href || !OFFER_PRICE.test(text)) return false;
  return consultPath(href);
}

const CALL_CTA_LABEL =
  /^(?:book a call|book a (?:\$\s*)?(?:99 )?strategy call|\/consult\/?|pay(?:\s+at)?)$/i;

/** True when an in-article consult link is a second call CTA, not a named mention. */
export function isInArticleCallCta(href: string | undefined, text: string): boolean {
  if (!consultPath(href)) return false;
  const label = text.trim();
  if (!label) return true;
  if (label.toLowerCase() === STRATEGY_CALL_INLINE_LABEL) return true;
  if (CALL_CTA_LABEL.test(label)) return true;
  if (/^book\b/i.test(label)) return true;
  if (OFFER_PRICE.test(label) && /book|pay/i.test(label)) return true;
  return false;
}

const STALE_LAUNCH_GUARANTEE_CLAUSE =
  /, and fix them free for 60 days after the launch session until they save you at least 3 hours a week \(measured as tasks [×x] minutes saved\)\.?/gi;
const STALE_LAUNCH_GUARANTEE_BARE =
  /fix them free for 60 days after the launch session until they save you at least 3 hours a week(?: \(measured as tasks [×x] minutes saved\))?\.?/gi;

function demoteConsultMarkdownLink(label: string, href: string): string {
  // Named mentions stay as words. Action CTAs are dropped; sentence-level
  // rewrites above handle the wrappers so leftover "see services" splices
  // cannot change the meaning.
  if (isInArticleCallCta(href, label)) return "";
  return label;
}

function tidyInsightBody(text: string): string {
  return text
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .replace(/[^\S\n]{2,}/g, " ")
    .replace(/ +([.,;:])/g, "$1")
    .replace(/ \)/g, ")")
    .replace(/\( /g, "(")
    .replace(/[ \t]+$/gm, "");
}

/**
 * Insights bodies stay in the database. This only changes what the article
 * template shows, so offer prices stay on the consult and Launch pages,
 * in-article call CTAs do not compete with the end-of-article button, and
 * the retired 60-day Launch guarantee is not shown to visitors.
 * Third-party prices (a vendor's own plans, a reported savings figure) stay.
 */
export function presentInsightArticleBody(body: string): string {
  let text = body.replace(STALE_LAUNCH_GUARANTEE_CLAUSE, `. ${LAUNCH_GUARANTEE_ARTICLE_LINE}`);
  text = text.replace(STALE_LAUNCH_GUARANTEE_BARE, LAUNCH_GUARANTEE_ARTICLE_LINE);

  // Redundant closers: the end-of-article Book a call button stays the CTA.
  text = text.replace(/\n?To talk it through,\s*\[[^\]]+\]\([^)]+\)\.?[ \t]*/gi, "\n");
  text = text.replace(/\n?To talk through your setup,\s*book a \[[^\]]+\]\([^)]+\)\.?[ \t]*/gi, "\n");
  text = text.replace(/\n?To talk through your setup,\s*book a strategy call\.?[ \t]*/gi, "\n");

  // Comparison-article payment / booking asides that duplicate the end button.
  text = text.replace(
    /\s*Pay at \[[^\]]+\]\([^)]+\),\s*and Roger will email or call to schedule\.?/gi,
    ""
  );
  text = text.replace(
    /,?\s*or book a call at \[[^\]]+\]\([^)]+\) and leave with the pick, the permissions, and a two-week pilot plan\.?/gi,
    "."
  );

  // Older stored booking phrases. Do not retarget them at /services: viewing
  // the services page does not book a call or produce a pilot plan.
  text = text.replace(
    /book a \$99 Technology Strategy Call at \[[^\]]*\]\([^)]+\)(?: and leave with a plan)?\.?/gi,
    ""
  );
  text = text.replace(/book a \[\$99 Strategy Call\]\([^)]+\)\.?/gi, "");

  text = text.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (full, label: string, href: string) => {
    if (!consultPath(href)) return full;
    return demoteConsultMarkdownLink(label, href);
  });
  text = text.replace(/Technology Strategy Call \(\$99\)/g, "Technology Strategy Call");
  text = text.replace(/Strategy Call \(\$99\)/g, "Strategy Call");
  text = text.replace(
    /Founding rate is \$799 for the first clients\./g,
    "Current founding details are on the [AI Teammate Launch](/services/ai-teammate-launch) page."
  );
  return tidyInsightBody(text);
}
