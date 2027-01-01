import Link from "next/link";

import { cn } from "@/lib/utils";

interface AccountLinkProps {
  isTransparent?: boolean;
  className?: string;
}

function AccountLink({ isTransparent = false, className }: AccountLinkProps) {
  return (
    <Link
      href="/account"
      className={cn(
        "inline-flex min-h-11 items-center",
        "type-label whitespace-nowrap",
        "transition-opacity duration-200",
        "hover:opacity-70",
        "motion-reduce:transition-none",
        isTransparent && "focus-on-dark",
        className,
      )}
    >
      Account
    </Link>
  );
}

export default AccountLink;
