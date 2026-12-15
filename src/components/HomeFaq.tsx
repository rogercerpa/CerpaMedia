import { Reveal } from "@/components/Reveal";
import { homeFaqJsonLd, type HomeFaq as HomeFaqItem } from "@/lib/home-faq";

export function HomeFaq({ faqs }: { faqs: HomeFaqItem[] }) {
  const jsonLd = homeFaqJsonLd(faqs);

  return (
    <section className="py-24 md:py-32 bg-bg-subtle border-y border-border">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal delay={100}>
          <h2 className="text-4xl md:text-5xl font-semibold text-text mb-12 tracking-tight text-center">
            Questions owners ask before they hire us
          </h2>
        </Reveal>
        <Reveal stagger staggerDelay={80}>
          {faqs.map((faq) => (
            <details key={faq.id} className="faq-item group">
              <summary className="faq-summary py-5 flex items-start justify-between gap-4 text-lg font-medium text-text">
                <span>{faq.question}</span>
                <span className="faq-toggle" aria-hidden="true">
                  +
                </span>
              </summary>
              <p className="pb-6 pr-10 text-[15px] text-text-muted leading-relaxed whitespace-pre-wrap">
                {faq.answer}
              </p>
            </details>
          ))}
        </Reveal>
        <Reveal delay={200}>
          <p className="mt-12 text-[15px] text-text-muted leading-relaxed text-center">
            Still have a question? Email{" "}
            <a href="mailto:cerpamedia@gmail.com" className="text-text hover:underline font-medium">
              cerpamedia@gmail.com
            </a>{" "}
            or call{" "}
            <a href="tel:+19432487410" className="text-text hover:underline font-medium">
              (943) 248-7410
            </a>
            .
          </p>
        </Reveal>
      </div>
    </section>
  );
}
