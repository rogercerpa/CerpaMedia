import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { PUBLIC_OFFERS } from "@/lib/offers";

export function OfferCards({
  headingLevel = "h3",
}: {
  headingLevel?: "h2" | "h3";
}) {
  const Heading = headingLevel;

  return (
    <Reveal stagger staggerDelay={80}>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {PUBLIC_OFFERS.map((offer) => (
          <Link
            key={offer.slug}
            href={offer.href}
            className="group flex h-full flex-col border border-border p-8 hover:border-text-muted transition-all duration-300 hover:-translate-y-0.5 motion-reduce:hover:translate-y-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text"
          >
            <Heading className="text-xl font-medium mb-3 text-text">
              {offer.name}
            </Heading>
            <p className="text-[15px] text-text-muted leading-relaxed flex-1">
              {offer.outcome}
            </p>
          </Link>
        ))}
      </div>
    </Reveal>
  );
}
