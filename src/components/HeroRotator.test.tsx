import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { HeroRotator } from "@/components/HeroRotator";
import { DEFAULT_HERO_PAIRS } from "@/lib/hero-content";
import { HOME_HEADLINE, HOME_SUPPORTING_LINE } from "@/lib/offers";

describe("HeroRotator server HTML", () => {
  it("renders pair 1 as the only h1", () => {
    const html = renderToStaticMarkup(
      <HeroRotator pairs={DEFAULT_HERO_PAIRS.map((pair) => ({ ...pair }))}>
        <a href="/consult">Book a call</a>
      </HeroRotator>,
    );

    expect(html.match(/<h1\b/g)).toHaveLength(1);
    expect(html).toContain(HOME_HEADLINE);
    expect(html).toContain(HOME_SUPPORTING_LINE);
    expect(html).toContain('aria-live="off"');
    expect(html).toContain('<a href="/consult">Book a call</a>');
    expect(html).not.toContain("From idea to working system");
    expect(html).not.toContain("The AI era is here");

    const firstSlide = html.slice(0, html.indexOf("</h1>"));
    expect(firstSlide).toContain(HOME_HEADLINE);
    expect(firstSlide).toContain("opacity-100");
    expect(firstSlide).not.toContain("aria-hidden");
  });
});
