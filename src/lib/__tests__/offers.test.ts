import { describe, expect, it } from "vitest";
import {
  HOME_HEADLINE,
  HOME_OFFERS_ANNOUNCEMENT,
  PUBLIC_OFFERS,
  STRATEGY_CALL_CREDIT_LINE,
  TOOLS_DISCLOSURE,
  creditCoversThreeOffers,
} from "@/lib/offers";

describe("public offers", () => {
  it("lists Easy to Find, Quick to Answer, then Simple to Run", () => {
    expect(PUBLIC_OFFERS.map((offer) => offer.name)).toEqual([
      "Easy to Find",
      "Quick to Answer",
      "Simple to Run",
    ]);
    expect(PUBLIC_OFFERS.map((offer) => offer.href)).toEqual([
      "/services/easy-to-find",
      "/services/quick-to-answer",
      "/services/ai-teammate-launch",
    ]);
  });

  it("keeps prices, size framing, and SMS out of cards, credit, and the home headline", () => {
    const text = [
      HOME_HEADLINE,
      HOME_OFFERS_ANNOUNCEMENT,
      STRATEGY_CALL_CREDIT_LINE,
      TOOLS_DISCLOSURE,
      ...PUBLIC_OFFERS.map((offer) => `${offer.name} ${offer.outcome}`),
    ].join("\n");

    expect(text).not.toMatch(/\$\s*\d|\b\d+\s*dollars?\b/i);
    expect(text).not.toMatch(/small[\s-]business|\bsmbs?\b/i);
    expect(text).not.toMatch(/\bsms\b|texting/i);
  });

  it("accepts credit copy only when it names all three offers", () => {
    expect(creditCoversThreeOffers(STRATEGY_CALL_CREDIT_LINE)).toBe(true);
    expect(
      creditCoversThreeOffers(
        "Your call fee counts toward an AI Teammate Launch if you purchase it within 30 days.",
      ),
    ).toBe(false);
    expect(creditCoversThreeOffers("Your call fee counts toward Easy to Find.")).toBe(false);
  });
});
