import { describe, expect, it } from "vitest";
import { HOME_FAQS, homeFaqJsonLd } from "@/lib/home-faq";
import { LAUNCH_GUARANTEE_LINE } from "@/lib/launch-copy";

const PRICE = /\$\s*\d|\b\d+\s*dollars?\b/i;
const SMS = /\bsms\b/i;
const SMB = /\bsmbs?\b|small[\s-]business(?:es)?/i;
const BOOK_A_CALL = /book a call/i;

describe("HOME_FAQS", () => {
  it("has the 10 approved questions", () => {
    expect(HOME_FAQS).toHaveLength(10);
    expect(HOME_FAQS.map((faq) => faq.question)).toEqual([
      "Why not just use ChatGPT?",
      "Who actually does the work?",
      "Do I own the accounts and logins?",
      "Will it send or spend anything without my OK?",
      "What happens if something breaks, or it doesn't save me time?",
      "What do you need from me and my team?",
      "How long does setup take?",
      "What if I'm not technical?",
      "How will I know it's paying off?",
      "What if I need more than two AI teammates, or I'm not sure what I need yet?",
    ]);
  });

  it("uses Option B in Q5 with no placeholder", () => {
    expect(HOME_FAQS[4].answer.startsWith(LAUNCH_GUARANTEE_LINE)).toBe(true);
    expect(HOME_FAQS[4].answer).not.toMatch(/placeholder|pending|option [abc]/i);
  });

  it("keeps the Woodstock radius in Q7 and does not call it a guarantee window", () => {
    expect(HOME_FAQS[6].answer).toContain("within 60 minutes of Woodstock, GA");
    expect(HOME_FAQS[6].answer).not.toMatch(/60[\s-]days?/);
  });

  it("does not put prices, SMS, SMB framing, or Book a call in answers", () => {
    const answers = HOME_FAQS.map((faq) => faq.answer).join("\n");
    expect(answers).not.toMatch(PRICE);
    expect(answers).not.toMatch(SMS);
    expect(answers).not.toMatch(SMB);
    expect(answers).not.toMatch(BOOK_A_CALL);
  });
});

describe("homeFaqJsonLd", () => {
  it("emits FAQPage JSON-LD for all 10 Q&As", () => {
    const jsonLd = homeFaqJsonLd(HOME_FAQS);
    expect(jsonLd["@type"]).toBe("FAQPage");
    expect(jsonLd.mainEntity).toHaveLength(10);
    expect(jsonLd.mainEntity[0]).toMatchObject({
      "@type": "Question",
      name: HOME_FAQS[0].question,
      acceptedAnswer: {
        "@type": "Answer",
        text: HOME_FAQS[0].answer,
      },
    });
  });
});
