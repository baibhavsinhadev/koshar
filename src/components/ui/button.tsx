import * as React from "react";

import { Slot } from "radix-ui";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  [
    "inline-flex shrink-0 items-center justify-center gap-2",
    "whitespace-nowrap select-none",
    "font-sans text-sm font-medium",
    "rounded-none border border-transparent",
    "transition-colors duration-200 ease-out",
    "disabled:pointer-events-none disabled:opacity-50",
    "focus-visible:outline-2",
    "focus-visible:outline-offset-4",
    "focus-visible:outline-ring",
    "aria-invalid:border-destructive",
    "[&_svg]:pointer-events-none",
    "[&_svg]:shrink-0",
    "[&_svg:not([class*='size-'])]:size-4",
    "motion-reduce:transition-none",
  ],
  {
    variants: {
      variant: {
        default: [
          "bg-primary text-primary-foreground",
          "hover:bg-signature",
          "active:bg-signature/90",
        ],

        secondary: [
          "bg-secondary text-secondary-foreground",
          "hover:bg-secondary/75",
          "active:bg-secondary/60",
        ],

        outline: [
          "border-ink bg-transparent text-ink",
          "hover:bg-ink hover:text-canvas",
        ],

        ghost: ["bg-transparent text-foreground", "hover:bg-neutral/50"],

        signature: ["bg-signature text-canvas", "hover:bg-ink"],

        inverse: [
          "bg-canvas text-ink",
          "hover:bg-neutral",
          "focus-visible:outline-canvas",
        ],

        destructive: [
          "bg-destructive text-destructive-foreground",
          "hover:bg-destructive/85",
        ],

        link: [
          "border-transparent bg-transparent text-foreground",
          "underline-offset-4 hover:underline",
        ],

        editorial: [
          "border-transparent bg-transparent text-foreground",
          "underline decoration-1 underline-offset-[6px]",
          "hover:text-signature",
        ],
      },

      size: {
        default: "h-12 px-7 py-3",
        sm: "h-11 px-5 py-2",
        lg: "h-14 px-9 py-4",
        xs: "h-8 px-3 text-xs",

        icon: "size-12 p-0",
        "icon-sm": "size-11 p-0",
        "icon-lg": "size-14 p-0",
        "icon-xs": "size-8 p-0",
      },
    },

    compoundVariants: [
      {
        variant: [
          "default",
          "secondary",
          "outline",
          "ghost",
          "signature",
          "inverse",
          "destructive",
        ],
        className: "uppercase tracking-label",
      },
      {
        variant: ["link", "editorial"],
        className: "px-0 tracking-normal",
      },
    ],

    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

type ButtonProps = React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  };

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  type,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot.Root : "button";

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...(!asChild && { type: type ?? "button" })}
      {...props}
    />
  );
}

export { Button, buttonVariants };
export type { ButtonProps };
