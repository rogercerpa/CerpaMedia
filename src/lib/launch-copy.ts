/**
 * Customer-facing AI Teammate Launch copy that must stay consistent
 * across the Launch page, Services card, homepage FAQ, and seed data.
 */

/** Option B customer line. Use verbatim wherever the guarantee is summarized. */
export const LAUNCH_GUARANTEE_LINE =
  "If your day-14 scorecard shows your first teammate saving you under 3 hours a week on its agreed job, Roger fixes it free through day 30: up to 3 fix sessions of up to 1 hour each. No refunds.";

/**
 * Same terms, with an extra first-teammate-only clause for copy that also
 * mentions launching two teammates (Insights bodies in particular).
 */
export const LAUNCH_GUARANTEE_ARTICLE_LINE =
  "If your day-14 scorecard shows your first teammate saving you under 3 hours a week on its agreed job, Roger fixes it free through day 30: up to 3 fix sessions of up to 1 hour each. That guarantee applies to the first teammate only. No refunds.";

export const LAUNCH_SERVICE_CARD_SETUP =
  "Roger sets it up with his AI team helping: he picks the right platform (Grok Bot, OpenAI Dots, Meta Muse, or Claude Cowork), launches 2 teammates from a starter menu, and sets approval rules so nothing sends, spends, or deletes without your OK.";

const STALE_LAUNCH_CARD_COPY =
  /60[\s-]days?|until you hit that bar|We pick the right platform \(Grok Bot/i;

/**
 * Prefer CMS card copy unless it still carries the retired open-ended
 * guarantee window or the old "We pick the right platform" setup line.
 */
export function publicLaunchServiceDescription(cmsDescription?: string | null): string {
  if (!cmsDescription?.trim() || STALE_LAUNCH_CARD_COPY.test(cmsDescription)) {
    return LAUNCH_SERVICE_CARD_SETUP;
  }
  return cmsDescription;
}
