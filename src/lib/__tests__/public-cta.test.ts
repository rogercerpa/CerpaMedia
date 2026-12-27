import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const root = process.cwd();

function read(rel: string) {
  return readFileSync(path.join(root, rel), "utf8");
}

describe("public call CTAs", () => {
  it("keeps the homepage hero Book a call and no extra inline consult CTAs", () => {
    const homepage = read("src/app/page.tsx");
    expect(homepage).toContain("STRATEGY_CALL_BUTTON_LABEL");
    expect(homepage).toContain('heroCta');
    expect(homepage).not.toMatch(/>book a call</);
    expect(homepage).toContain("hand you the keys.");
    expect(homepage).not.toMatch(/hand you the keys —/);
    expect(homepage).toContain("from templates to integrations.");
    expect(homepage).toContain('href="/services"');
    expect(homepage).toContain("Start on the");
    expect(homepage).not.toMatch(/See services and we/i);
  });

  it("does not put a Book a call button in the header", () => {
    const nav = read("src/components/Navigation.tsx");
    expect(nav).toContain('href="/consult"');
    expect(nav).toContain("Strategy Call");
    expect(nav).not.toMatch(/Book a call/i);
  });

  it("keeps the phone tab bar off /consult", () => {
    const tabs = read("src/components/mobile-tabs.ts");
    expect(tabs).not.toMatch(/href:\s*"\/consult"/);
  });
});
