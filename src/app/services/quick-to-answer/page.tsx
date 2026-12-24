import { Reveal } from "@/components/Reveal";
import { StrategyCallCreditNames } from "@/components/StrategyCallCreditNames";
import { StrategyCallLink } from "@/components/StrategyCallLink";
import { ToolsDisclosure } from "@/components/ToolsDisclosure";
import { getLaunchOffer } from "@/lib/get-launch-offer";
import { LAUNCH_GUARANTEE_LINE } from "@/lib/launch-copy";
import { launchPriceLine, launchSpotLine } from "@/lib/launch-offer";
import { TOOLS_DISCLOSURE } from "@/lib/offers";
import { publicPageMetadata } from "@/lib/seo";
import { STRATEGY_CALL_BUTTON_LABEL } from "@/lib/insight-strategy-call";
import type { Metadata } from "next";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  return publicPageMetadata("/services/quick-to-answer", {
    alternates: { canonical: "https://cerpamedia.com/services/quick-to-answer" },
  });
}

export default async function QuickToAnswerPage() {
  const offer = await getLaunchOffer();
  const spotLine = launchSpotLine(offer);

  return (
    <div>
      <section className="bg-bg py-24 md:py-32 lg:py-40">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center">
              <p className="text-sm uppercase tracking-wider text-text-muted font-medium mb-4">
                Quick to Answer
              </p>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-semibold mb-6 text-text tracking-tight leading-[1.1]">
                Every new inquiry gets a drafted reply
              </h1>
              <p className="text-2xl md:text-3xl font-medium mb-4 text-text">
                {launchPriceLine(offer)}
              </p>
              {spotLine ? (
                <p className="text-[13px] text-text-muted mb-6">{spotLine}</p>
              ) : null}
              <p className="text-lg text-text-muted mb-6 max-w-2xl mx-auto leading-relaxed">
                Best fit: owner-led businesses that get leads by email, web form or Google and lose some because replies and quote follow-ups take too long.
              </p>
              <p className="text-[15px] text-text-muted mb-12 max-w-2xl mx-auto leading-relaxed">
                Working in 14 days. You approve every reply and follow-up. {LAUNCH_GUARANTEE_LINE}
              </p>
              <StrategyCallLink
                href="/consult"
                className="inline-block bg-cta text-cta-text px-8 py-3.5 text-[15px] font-medium hover:bg-cta-hover transition-all duration-200 hover:-translate-y-0.5"
              >
                {STRATEGY_CALL_BUTTON_LABEL}
              </StrategyCallLink>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-bg-subtle py-16 md:py-20 border-y border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal delay={80}>
            <ToolsDisclosure className="text-[15px] text-text-muted leading-relaxed text-center max-w-2xl mx-auto" />
          </Reveal>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal delay={100}>
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-semibold text-text mb-4 tracking-tight">
                Done for you
              </h2>
              <p className="text-lg text-text-muted max-w-2xl mx-auto leading-relaxed">
                Built on the same starter jobs as Simple to Run. The owner approves everything.
              </p>
            </div>
          </Reveal>
          <Reveal stagger staggerDelay={70}>
            <div className="space-y-6">
              <div className="border border-border p-8 hover:border-text-muted transition-all duration-300">
                <h3 className="text-xl font-medium mb-2 text-text">Lead intake</h3>
                <p className="text-[15px] text-text-muted leading-relaxed">
                  Sorts each inquiry and drafts the reply for your OK.
                </p>
              </div>
              <div className="border border-border p-8 hover:border-text-muted transition-all duration-300">
                <h3 className="text-xl font-medium mb-2 text-text">Quote drafts</h3>
                <p className="text-[15px] text-text-muted leading-relaxed">
                  Builds pricing and writes a client-ready proposal from your template.
                </p>
              </div>
              <div className="border border-border p-8 hover:border-text-muted transition-all duration-300">
                <h3 className="text-xl font-medium mb-2 text-text">Quote follow-ups</h3>
                <p className="text-[15px] text-text-muted leading-relaxed">
                  Drafts the next note so no quote sits quiet while you&apos;re on a job.
                </p>
              </div>
              <div className="border border-border p-8 bg-bg-subtle">
                <h3 className="text-lg font-medium mb-3 text-text">You own the accounts</h3>
                <p className="text-[15px] text-text-muted leading-relaxed">
                  Tool accounts stay in your name. Nothing sends until you approve it.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-bg-subtle py-24 md:py-32 border-y border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal delay={100}>
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-semibold text-text mb-4 tracking-tight">
                How it works
              </h2>
            </div>
          </Reveal>
          <Reveal stagger staggerDelay={80}>
            <div className="space-y-8">
              <div className="flex gap-6">
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 border-2 border-text flex items-center justify-center text-text font-medium text-sm">
                    1
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-medium mb-2 text-text">15-minute intake form</h3>
                  <p className="text-[15px] text-text-muted leading-relaxed">
                    Tell Roger which jobs you want handled, what tools you already use, and what approvals you need. Takes 15 minutes. Roger sends the form after you book.
                  </p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 border-2 border-text flex items-center justify-center text-text font-medium text-sm">
                    2
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-medium mb-2 text-text">Setup session (in-person or virtual)</h3>
                  <p className="text-[15px] text-text-muted leading-relaxed mb-2">
                    <strong className="text-text">Option A:</strong> One 2-hour in-person visit (if you&apos;re within 60 minutes of Woodstock, GA by Google Maps at booking)
                  </p>
                  <p className="text-[15px] text-text-muted leading-relaxed">
                    <strong className="text-text">Option B:</strong> Two 1-hour virtual sessions (Zoom or Microsoft Teams)
                  </p>
                  <p className="text-[15px] text-text-muted leading-relaxed mt-2">
                    Roger sets it up with his AI team helping: he picks the right tool (Grok Bot, OpenAI Dots, Meta Muse, or Claude Cowork), sets up the jobs, configures approval rules, and tests live.
                  </p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 border-2 border-text flex items-center justify-center text-text font-medium text-sm">
                    3
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-medium mb-2 text-text">Day-14 check-in with scorecard</h3>
                  <p className="text-[15px] text-text-muted leading-relaxed">
                    Two weeks after the launch session, Roger reviews the scorecard with you: hours saved (measured as tasks completed × minutes saved per task), tasks completed, friction points. {LAUNCH_GUARANTEE_LINE}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-20 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal delay={100}>
            <div className="border-2 border-text p-8 md:p-12 bg-bg">
              <div className="text-center mb-6">
                <h2 className="text-3xl md:text-4xl font-semibold text-text mb-4 tracking-tight">
                  The guarantee
                </h2>
                <p className="text-xl font-medium text-text">
                  {LAUNCH_GUARANTEE_LINE}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-charcoal py-24 md:py-32">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Reveal delay={100}>
            <h2 className="text-4xl md:text-5xl font-semibold text-white mb-6 tracking-tight">
              Start with a call
            </h2>
            <p className="text-[15px] text-white/80 mb-6 max-w-2xl mx-auto leading-relaxed">
              There is no checkout on this page. {TOOLS_DISCLOSURE}
            </p>
            <p className="text-sm text-white/70">
              The $99 is credited toward <StrategyCallCreditNames className="hover:text-white underline" /> if you purchase one within 30 days. Questions first? <a href="mailto:cerpamedia@gmail.com" className="hover:text-white underline">cerpamedia@gmail.com</a>
            </p>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
