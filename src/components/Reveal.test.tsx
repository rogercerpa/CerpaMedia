import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { Reveal, REVEAL_OBSERVER_OPTIONS } from "@/components/Reveal";

function wouldIntersect({
  elementHeight,
  viewportHeight,
  threshold,
  rootMarginBottom = 0,
}: {
  elementHeight: number;
  viewportHeight: number;
  threshold: number;
  rootMarginBottom?: number;
}) {
  const rootHeight = Math.max(0, viewportHeight + rootMarginBottom);
  const visiblePx = Math.min(elementHeight, rootHeight);
  const ratio = elementHeight === 0 ? 0 : visiblePx / elementHeight;
  return visiblePx > 0 && ratio >= threshold;
}

const css = readFileSync("src/app/globals.css", "utf8");

describe("Reveal observer options", () => {
  it("counts any visible pixel so a list taller than the phone viewport can still reveal", () => {
    expect(REVEAL_OBSERVER_OPTIONS.threshold).toBe(0);
    expect(String(REVEAL_OBSERVER_OPTIONS.rootMargin ?? "0px")).not.toMatch(/-\d/);
  });

  it("documents why threshold 0.1 and a -50px rootMargin blanked /insights on a phone", () => {
    const phone = { elementHeight: 9000, viewportHeight: 844 };
    expect(
      wouldIntersect({ ...phone, threshold: 0.1, rootMarginBottom: -50 })
    ).toBe(false);
    expect(wouldIntersect({ ...phone, threshold: 0, rootMarginBottom: 0 })).toBe(true);
  });
});

describe("Reveal fail-open CSS", () => {
  it("keeps content visible until JS marks a reveal as pending", () => {
    const revealRule = css.match(/  \.reveal \{[^}]+\}/)?.[0];
    expect(revealRule).toBeTruthy();
    expect(revealRule).not.toContain("opacity: 0");

    const staggerRule = css.match(/  \.reveal-stagger-container > \* \{[^}]+\}/)?.[0];
    expect(staggerRule).toBeTruthy();
    expect(staggerRule).not.toContain("opacity: 0");

    expect(css).toContain('.reveal[data-reveal="pending"]:not(.reveal-visible)');
    expect(css).toContain(
      '.reveal-stagger-container[data-reveal="pending"] > *:not(.reveal-visible)'
    );
  });

  it("keeps pending reveals visible when the user prefers reduced motion", () => {
    const reduced = css.split("@media (prefers-reduced-motion: reduce)")[1];
    expect(reduced).toBeTruthy();
    expect(reduced).toContain('.reveal[data-reveal="pending"]');
    expect(reduced).toContain(
      ".reveal-stagger-container[data-reveal=\"pending\"] > *"
    );
    expect(reduced).toContain("opacity: 1 !important");
  });
});

describe("Reveal server HTML", () => {
  it("renders post links visible without waiting for the observer", () => {
    const html = renderToStaticMarkup(
      <Reveal stagger staggerDelay={80}>
        <div data-href="/insights/chatgpt-accounting-plugin-month-end">Accounting plugin</div>
      </Reveal>
    );

    expect(html).toContain('data-href="/insights/chatgpt-accounting-plugin-month-end"');
    expect(html).toContain("reveal-stagger-container");
    expect(html).not.toContain('data-reveal="pending"');
    expect(html).not.toContain("opacity-0");
  });
});
