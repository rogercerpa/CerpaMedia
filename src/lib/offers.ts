/**
 * Public three-offer lineup. Prices stay on each offer's own page.
 * Strategy Call credit covers all three within 30 days of the call.
 */

export const TOOLS_DISCLOSURE =
  "We use modern tools, including AI, to do this quickly. A person checks the work, and nothing sends, spends or deletes without your OK.";

export const HOME_HEADLINE = "More booked jobs. Fewer hours at your desk.";

export const HOME_SUPPORTING_LINE =
  "We set up the online basics, fast follow-up and admin help owner-led local businesses ask for, done for you, on accounts you own.";

export const HOME_OFFERS_ANNOUNCEMENT =
  "Start with the setup that fits: Easy to Find, Quick to Answer or Simple to Run.";

export type OfferSlug = "easy-to-find" | "quick-to-answer" | "simple-to-run";

export type PublicOffer = {
  slug: OfferSlug;
  name: string;
  href: string;
  outcome: string;
};

export const PUBLIC_OFFERS: readonly PublicOffer[] = [
  {
    slug: "easy-to-find",
    name: "Easy to Find",
    href: "/services/easy-to-find",
    outcome:
      "Be easy to find nearby and easy to book. Your Google profile and one clear request-a-time page, set up for you.",
  },
  {
    slug: "quick-to-answer",
    name: "Quick to Answer",
    href: "/services/quick-to-answer",
    outcome: "Every new inquiry gets a drafted reply and every quote gets a follow-up, ready for your OK.",
  },
  {
    slug: "simple-to-run",
    name: "Simple to Run",
    href: "/services/ai-teammate-launch",
    outcome:
      "Inbox, invoices and paperwork handled in the background, with nothing sent until you approve it.",
  },
] as const;

/** Customer-facing credit line. No price. */
export const STRATEGY_CALL_CREDIT_LINE =
  "Your call fee counts toward Easy to Find, Quick to Answer or Simple to Run if you purchase one within 30 days.";

/**
 * Exception clause used where the surrounding copy already names the $99 fee.
 * Legal pages keep their own sentence; only this clause is swapped.
 */
export const STRATEGY_CALL_CREDIT_EXCEPTION =
  "if you purchase Easy to Find, Quick to Answer or Simple to Run within 30 days of your call, the $99 comes off";

export const STRATEGY_CALL_CREDIT_LEGAL =
  "if you purchase Easy to Find, Quick to Answer or Simple to Run within 30 days of your Strategy Call, the $99 is credited toward that purchase";

export const EASY_TO_FIND_GUARANTEE =
  "If your Google profile isn't complete and your request-a-time page isn't live and delivering to your inbox within 10 business days of kickoff, Roger fixes it free through day 30: up to 3 fix sessions of up to 1 hour each. No refunds.";

export const EASY_TO_FIND_GUARANTEE_LIMITS =
  "This covers the setup we control. Rankings, calls and bookings aren't promised. Google's own verification and review times are outside CerpaMedia's control.";

export function creditCoversThreeOffers(text: string): boolean {
  return (
    /easy to find/i.test(text) &&
    /quick to answer/i.test(text) &&
    /simple to run/i.test(text) &&
    /counts toward|credited toward/i.test(text)
  );
}

export function isPreviewDeployment(): boolean {
  return process.env.VERCEL_ENV === "preview";
}
