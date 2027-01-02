"use client";

import { SubmitEvent, useId, useState } from "react";
import { ArrowRightIcon } from "lucide-react";

import { cn } from "@/lib/utils";

interface NewsletterFormProps {
  className?: string;
}

function NewsletterForm({ className }: NewsletterFormProps) {
  const emailId = useId();
  const feedbackId = useId();

  const [email, setEmail] = useState("");
  const [feedback, setFeedback] = useState<{
    type: "error" | "info";
    message: string;
  } | null>(null);

  function handleSubmit(event: SubmitEvent) {
    event.preventDefault();

    const normalizedEmail = email.trim();

    const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail);
    if (!isValidEmail) {
      setFeedback({
        type: "error",
        message: "Please enter a valid email address.",
      });

      return;
    }

    setFeedback({
      type: "info",
      message:
        "Thank you for your interest. Newsletter subscriptions are not yet available in this demo.",
    });

    setEmail("");
  }

  return (
    <form
      data-slot="newsletter-form"
      onSubmit={handleSubmit}
      noValidate
      className={cn("mx-auto w-full max-w-xl space-y-3", className)}
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:gap-0">
        <label htmlFor={emailId} className="sr-only">
          Email address
        </label>

        <input
          id={emailId}
          name="email"
          type="email"
          autoComplete="email"
          inputMode="email"
          required
          maxLength={254}
          value={email}
          placeholder="Your email address"
          aria-invalid={feedback?.type === "error"}
          aria-describedby={feedback ? feedbackId : undefined}
          onChange={(event) => {
            setEmail(event.target.value);

            if (feedback) {
              setFeedback(null);
            }
          }}
          className={cn(
            "min-h-13 min-w-0 flex-1",
            "border border-foreground/25",
            "bg-transparent px-4 py-3 text-sm",
            "placeholder:text-muted-foreground",
            "focus-visible:outline-2",
            "focus-visible:outline-offset-2",
          )}
        />

        <button
          type="submit"
          className={cn(
            "group inline-flex min-h-13",
            "items-center justify-center gap-3",
            "bg-primary px-6 py-3",
            "text-primary-foreground",
            "text-xs font-medium tracking-[0.15em]",
            "uppercase transition-opacity",
            "hover:opacity-90",
            "focus-visible:outline-2",
            "focus-visible:outline-offset-4",
          )}
        >
          Subscribe
          <ArrowRightIcon
            aria-hidden="true"
            className="size-4 transition-transform motion-safe:group-hover:translate-x-1"
          />
        </button>
      </div>

      <div
        id={feedbackId}
        aria-live="polite"
        aria-atomic="true"
        className="min-h-5"
      >
        {feedback && (
          <p
            className={cn(
              "text-sm leading-relaxed",
              feedback.type === "error"
                ? "text-destructive"
                : "text-muted-foreground",
            )}
          >
            {feedback.message}
          </p>
        )}
      </div>
    </form>
  );
}

export default NewsletterForm;
