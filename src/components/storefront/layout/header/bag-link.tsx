import Link from "next/link";
import { ShoppingBagIcon } from "lucide-react";

import { cn } from "@/lib/utils";

interface BagLinkProps {
  count?: number;
  isTransparent?: boolean;
  className?: string;
}

function BagLink({
  count = 0,
  isTransparent = false,
  className,
}: BagLinkProps) {
  return (
    <Link
      href="/bag"
      aria-label={`Shopping bag, ${count} ${count === 1 ? "item" : "items"}`}
      className={cn(
        "inline-flex min-h-11 min-w-11",
        "items-center justify-center",
        "whitespace-nowrap",
        "transition-opacity duration-200",
        "hover:opacity-70",
        "motion-reduce:transition-none",
        isTransparent && "focus-on-dark",
        className,
      )}
    >
      <span className="hidden type-label xl:inline">Bag ({count})</span>

      <span
        className="inline-flex items-center gap-1 xl:hidden"
        aria-hidden="true"
      >
        <ShoppingBagIcon className="size-5" strokeWidth={1.5} />
        <span className="type-meta">{count}</span>
      </span>
    </Link>
  );
}

export default BagLink;
