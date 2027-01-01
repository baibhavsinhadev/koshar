import Link from "next/link";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";
import { STOREFRONT_CONFIG } from "@/config/storefront";

const wordmarkVariants = cva(
  [
    "inline-flex items-center justify-center",
    "font-editorial font-medium",
    "leading-none tracking-wordmark",
    "whitespace-nowrap select-none",
  ],
  {
    variants: {
      size: {
        sm: "text-xl",
        md: "text-2xl md:text-3xl lg:text-4xl",
        lg: "text-4xl md:text-5xl lg:text-6xl",
        xl: "text-6xl md:text-7xl lg:text-8xl",
      },
    },

    defaultVariants: {
      size: "md",
    },
  },
);

interface WordmarkProps extends VariantProps<typeof wordmarkVariants> {
  className?: string;
  linked?: boolean;
}

export default function Wordmark({ size, className, linked }: WordmarkProps) {
  const classes = cn(wordmarkVariants({ size }), className);

  const content = (
    <span className="pl-[0.25em]">{STOREFRONT_CONFIG.brand.name}</span>
  );

  if (!linked) return <span className={classes}>{content}</span>;

  return (
    <Link
      href="/"
      aria-label={`${STOREFRONT_CONFIG.brand.name} - Home`}
      className={cn(classes, "min-h-11")}
    >
      {content}
    </Link>
  );
}
