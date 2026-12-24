import Link from "next/link";
import { PUBLIC_OFFERS } from "@/lib/offers";

export function StrategyCallCreditNames({
  className = "text-text hover:underline font-medium",
}: {
  className?: string;
}) {
  return (
    <>
      {PUBLIC_OFFERS.map((offer, index) => {
        const separator =
          index === 0 ? null : index === PUBLIC_OFFERS.length - 1 ? " or " : ", ";
        return (
          <span key={offer.slug}>
            {separator}
            <Link href={offer.href} className={className}>
              {offer.name}
            </Link>
          </span>
        );
      })}
    </>
  );
}
