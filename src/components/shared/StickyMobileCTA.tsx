import Link from "next/link";
import { ClipboardCheck } from "lucide-react";

/**
 * Mobile-only sticky bottom bar. Links to the second-opinion form — no modal, no confirmation step.
 */
export function StickyMobileCTA() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-primary shadow-[0_-4px_16px_rgba(0,0,0,0.15)] flex">
      <Link
        href="/get-a-second-opinion"
        className="flex-1 flex items-center justify-center gap-2 py-4 text-center text-primary-foreground font-bold cursor-pointer"
      >
        <ClipboardCheck className="w-4 h-4" />
        Second Opinion
      </Link>
    </div>
  );
}
