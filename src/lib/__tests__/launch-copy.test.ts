import { describe, expect, it } from "vitest";
import {
  LAUNCH_GUARANTEE_ARTICLE_LINE,
  LAUNCH_GUARANTEE_LINE,
  LAUNCH_SERVICE_CARD_SETUP,
  publicLaunchServiceDescription,
} from "@/lib/launch-copy";

describe("LAUNCH_GUARANTEE_LINE", () => {
  it("is Option B verbatim", () => {
    expect(LAUNCH_GUARANTEE_LINE).toBe(
      "If your day-14 scorecard shows your first teammate saving you under 3 hours a week on its agreed job, Roger fixes it free through day 30: up to 3 fix sessions of up to 1 hour each. No refunds.",
    );
  });

  it("adds a first-teammate-only clause for article summaries", () => {
    expect(LAUNCH_GUARANTEE_ARTICLE_LINE).toBe(
      "If your day-14 scorecard shows your first teammate saving you under 3 hours a week on its agreed job, Roger fixes it free through day 30: up to 3 fix sessions of up to 1 hour each. That guarantee applies to the first teammate only. No refunds.",
    );
    expect(LAUNCH_GUARANTEE_ARTICLE_LINE.startsWith(LAUNCH_GUARANTEE_LINE.replace(" No refunds.", ""))).toBe(
      true,
    );
  });
});

describe("publicLaunchServiceDescription", () => {
  it("replaces retired open-ended window copy from CMS", () => {
    expect(
      publicLaunchServiceDescription(
        "We pick the right platform (Grok Bot, OpenAI Dots, Meta Muse, or Claude Cowork), launch 2 teammates from a starter menu, and set approval rules so nothing sends, spends, or deletes without your OK. If your first teammate isn't saving at least 3 hours a week, we keep fixing it free (60-day window from the launch session).",
      ),
    ).toBe(LAUNCH_SERVICE_CARD_SETUP);
  });

  it("replaces the old We-pick setup line", () => {
    expect(
      publicLaunchServiceDescription(
        "We pick the right platform (Grok Bot, OpenAI Dots, Meta Muse, or Claude Cowork), launch 2 teammates from a starter menu, and set approval rules so nothing sends, spends, or deletes without your OK.",
      ),
    ).toBe(LAUNCH_SERVICE_CARD_SETUP);
  });

  it("keeps custom CMS copy that is already current", () => {
    expect(publicLaunchServiceDescription(LAUNCH_SERVICE_CARD_SETUP)).toBe(
      LAUNCH_SERVICE_CARD_SETUP,
    );
  });

  it("falls back when CMS copy is missing", () => {
    expect(publicLaunchServiceDescription(null)).toBe(LAUNCH_SERVICE_CARD_SETUP);
    expect(publicLaunchServiceDescription("")).toBe(LAUNCH_SERVICE_CARD_SETUP);
  });
});
