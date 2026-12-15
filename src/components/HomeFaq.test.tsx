import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { HomeFaq } from "@/components/HomeFaq";
import { HOME_FAQS } from "@/lib/home-faq";

describe("HomeFaq", () => {
  const html = renderToStaticMarkup(<HomeFaq faqs={HOME_FAQS} />);

  it("renders an accessible details/summary accordion for each question", () => {
    expect(html).toContain("Questions owners ask before they hire us");
    expect((html.match(/<details /g) ?? []).length).toBe(10);
    expect((html.match(/<summary /g) ?? []).length).toBe(10);
    expect(html).toContain(HOME_FAQS[0].question);
    expect(html).toContain(HOME_FAQS[4].answer);
  });

  it("includes FAQPage JSON-LD", () => {
    expect(html).toContain('type="application/ld+json"');
    expect(html).toContain('"@type":"FAQPage"');
    expect(html).toContain(HOME_FAQS[0].question);
  });

  it("ends with the contact email and phone, and has no Book a call link in answers", () => {
    expect(html).toContain("Still have a question?");
    expect(html).toContain("mailto:cerpamedia@gmail.com");
    expect(html).toContain("tel:+19432487410");
    expect(html).toContain("(943) 248-7410");
    expect(html).not.toMatch(/Book a call/i);
    expect(html).not.toContain('href="/consult"');
  });
});
