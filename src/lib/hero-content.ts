import { HOME_HEADLINE, HOME_SUPPORTING_LINE } from "./offers";
import { presentHeroSubheadline } from "./reword-small-business";

export interface HeroPair {
  headline: string;
  subheadline: string;
}

export interface HeroContent {
  /** Pair 1. This is the page h1 and the server-rendered headline. */
  headline: string;
  /** Pair 1 supporting line. */
  subheadline: string;
  pairs: HeroPair[];
  primaryCtaLabel: string;
  primaryCtaUrl: string;
  secondaryCtaLabel: string;
  secondaryCtaUrl: string;
}

/**
 * Built-in hero. One pair so rotating taglines cannot compete with the
 * headline. Production still stores a `home-hero` row; a saved `pairs`
 * list wins on production. Preview deployments overlay this copy so the
 * reviewer can see it without a database write.
 */
export const DEFAULT_HERO_PAIRS: readonly HeroPair[] = [
  {
    headline: HOME_HEADLINE,
    subheadline: HOME_SUPPORTING_LINE,
  },
];

/** Headlines from the previous five-line rotator. Kept so tests and docs can name them. */
export const PREVIOUS_ROTATING_HERO_HEADLINES = [
  "From idea to working system in days, not months.",
  "Build more. Build better. In a fraction of the time.",
  "The AI era is here. Put it to work for you.",
  "Prototype Monday. Production by Friday.",
  "Reach further, faster.",
] as const;

/** Headline stored on production before the rotating list existed. */
export const LEGACY_HERO_HEADLINE =
  "Stop losing hours to tools that don't talk to each other.";

function cloneDefaultPairs(): HeroPair[] {
  return DEFAULT_HERO_PAIRS.map((pair) => ({
    headline: pair.headline,
    subheadline: pair.subheadline,
  }));
}

function asRecord(raw: unknown): Record<string, unknown> {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {};
  return raw as Record<string, unknown>;
}

function readString(value: unknown): string {
  return typeof value === "string" ? value : "";
}

function isLegacyHeadline(headline: string): boolean {
  const normalized = headline
    .trim()
    .replace(/[’‘´]/g, "'")
    .replace(/\s+/g, " ");
  return normalized === LEGACY_HERO_HEADLINE;
}

const PREVIOUS_ROTATING_HEADLINE_SET = new Set<string>(PREVIOUS_ROTATING_HERO_HEADLINES);

/** True when every saved line is from the old five-line rotator. */
export function isPreviousRotatingHero(pairs: HeroPair[]): boolean {
  return pairs.length > 0 && pairs.every((pair) => PREVIOUS_ROTATING_HEADLINE_SET.has(pair.headline));
}

function readPair(value: unknown): HeroPair | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const record = value as Record<string, unknown>;
  const headline = readString(record.headline).trim();
  const subheadline = readString(record.subheadline).trim();
  if (!headline || !subheadline) return null;
  return {
    headline,
    subheadline: presentHeroSubheadline(subheadline),
  };
}

/** Valid pairs from a stored list, or null when the list is missing or empty. */
export function resolveHeroPairs(rawPairs: unknown): HeroPair[] | null {
  if (!Array.isArray(rawPairs)) return null;
  const pairs = rawPairs
    .map(readPair)
    .filter((pair): pair is HeroPair => pair !== null);
  return pairs.length > 0 ? pairs : null;
}

export function hasSavedHeroPairs(raw: unknown): boolean {
  return resolveHeroPairs(asRecord(raw).pairs) !== null;
}

/**
 * A non-legacy headline saved in the old single-headline shape.
 * The public page does not show it until it is added to `pairs`.
 * The admin editor quotes it so the line is not lost on the next save.
 */
export function previousSingleHeadline(raw: unknown): string | null {
  if (hasSavedHeroPairs(raw)) return null;
  const headline = readString(asRecord(raw).headline).trim();
  if (!headline || isLegacyHeadline(headline)) return null;
  return headline;
}

export function resolveHeroContent(raw: unknown): HeroContent {
  const record = asRecord(raw);
  const storedPairs = resolveHeroPairs(record.pairs);
  const pairs =
    storedPairs && !isPreviousRotatingHero(storedPairs) ? storedPairs : cloneDefaultPairs();
  const first = pairs[0];

  return {
    pairs,
    headline: first.headline,
    subheadline: first.subheadline,
    primaryCtaLabel: readString(record.primaryCtaLabel),
    primaryCtaUrl: readString(record.primaryCtaUrl),
    secondaryCtaLabel: readString(record.secondaryCtaLabel),
    secondaryCtaUrl: readString(record.secondaryCtaUrl),
  };
}

/** Keep CMS call-to-action fields; replace the rotating lines with the proposed pair. */
export function overlayProposedHero(hero: HeroContent): HeroContent {
  const pairs = cloneDefaultPairs();
  const first = pairs[0];
  return {
    ...hero,
    pairs,
    headline: first.headline,
    subheadline: first.subheadline,
  };
}
