import { Reveal } from "@/components/Reveal";
import { StrategyCallCreditNames } from "@/components/StrategyCallCreditNames";
import { StrategyCallLink } from "@/components/StrategyCallLink";
import { ToolsDisclosure } from "@/components/ToolsDisclosure";
import {
  EASY_TO_FIND_GUARANTEE,
  EASY_TO_FIND_GUARANTEE_LIMITS,
  TOOLS_DISCLOSURE,
} from "@/lib/offers";
import { publicPageMetadata } from "@/lib/seo";
import { STRATEGY_CALL_BUTTON_LABEL } from "@/lib/insight-strategy-call";
import type { Metadata } from "next";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  return publicPageMetadata("/services/easy-to-find", {
    alternates: { canonical: "https://cerpamedia.com/services/easy-to-find" },
  });
}

export default function EasyToFindPage() {
  return (
    <div>
      <section className="bg-bg py-24 md:py-32 lg:py-40">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center">
              <p className="text-sm uppercase tracking-wider text-text-muted font-medium mb-4">
                Easy to Find
              </p>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-semibold mb-6 text-text tracking-tight leading-[1.1]">
                Be easy to find nearby and easy to book
              </h1>
              <p className="text-lg text-text-muted mb-6 max-w-2xl mx-auto leading-relaxed">
                Best fit: owner-led businesses that take appointments or quote requests and whose Google listing or site is out of date, hard to use on a phone, or doesn&apos;t deliver inquiries reliably.
              </p>
              <p className="text-2xl md:text-3xl font-medium mb-4 text-text">
                $600–$900 one time, confirmed in writing before you pay
              </p>
              <p className="text-[15px] text-text-muted mb-12 max-w-2xl mx-auto leading-relaxed">
                Live within 10 business days of the kickoff session. You own the Google profile, domain and site accounts. Nothing goes live until you approve it.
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
            </div>
          </Reveal>
          <Reveal stagger staggerDelay={70}>
            <div className="space-y-6">
              <div className="border border-border p-8 hover:border-text-muted transition-all duration-300">
                <h3 className="text-xl font-medium mb-2 text-text">Google Business Profile, completed</h3>
                <p className="text-[15px] text-text-muted leading-relaxed">
                  Categories, services, hours, and photos you supply — completed and corrected so nearby searches can find the right listing.
                </p>
              </div>
              <div className="border border-border p-8 hover:border-text-muted transition-all duration-300">
                <h3 className="text-xl font-medium mb-2 text-text">One clear request-a-time page</h3>
                <p className="text-[15px] text-text-muted leading-relaxed">
                  A page that is easy to use on a phone, with a form that lands in your inbox.
                </p>
              </div>
              <div className="border border-border p-8 hover:border-text-muted transition-all duration-300">
                <h3 className="text-xl font-medium mb-2 text-text">Drafted review replies</h3>
                <p className="text-[15px] text-text-muted leading-relaxed">
                  Replies drafted for your OK. Nothing posts until you approve it.
                </p>
              </div>
              <div className="border border-border p-8 hover:border-text-muted transition-all duration-300">
                <h3 className="text-xl font-medium mb-2 text-text">A short monthly checklist</h3>
                <p className="text-[15px] text-text-muted leading-relaxed">
                  A written note on what to check each month so the listing stays accurate.
                </p>
              </div>
              <div className="border border-border p-8 bg-bg-subtle">
                <h3 className="text-lg font-medium mb-3 text-text">You own the accounts</h3>
                <p className="text-[15px] text-text-muted leading-relaxed">
                  The Google profile, domain and site accounts stay in your name. You approve everything before it goes live.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-bg-subtle py-20 md:py-24 border-y border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal delay={100}>
            <div className="border-2 border-text p-8 md:p-12 bg-bg">
              <div className="text-center mb-8">
                <h2 className="text-3xl md:text-4xl font-semibold text-text mb-4 tracking-tight">
                  The guarantee
                </h2>
                <p className="text-xl font-medium text-text mb-4">
                  {EASY_TO_FIND_GUARANTEE}
                </p>
              </div>
              <p className="text-[15px] text-text-muted leading-relaxed">
                {EASY_TO_FIND_GUARANTEE_LIMITS}
              </p>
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
              Price is confirmed in writing before you pay. There is no checkout on this page. {TOOLS_DISCLOSURE}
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
