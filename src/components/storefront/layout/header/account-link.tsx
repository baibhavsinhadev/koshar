import Link from "next/link";
import { forwardRef, type ComponentPropsWithoutRef } from "react";

import { cn } from "@/lib/utils";

interface AccountLinkProps extends Omit<
  ComponentPropsWithoutRef<typeof Link>,
  "href" | "children"
> {
  isTransparent?: boolean;
}

const AccountLink = forwardRef<HTMLAnchorElement, AccountLinkProps>(
  function AccountLink({ isTransparent = false, className, ...props }, ref) {
    return (
      <Link
        {...props}
        ref={ref}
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
  },
);

export default AccountLink;
