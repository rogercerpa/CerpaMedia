import { TOOLS_DISCLOSURE } from "@/lib/offers";

export function ToolsDisclosure({ className }: { className?: string }) {
  return (
    <p className={className ?? "text-[15px] text-text-muted leading-relaxed"}>
      {TOOLS_DISCLOSURE}
    </p>
  );
}
