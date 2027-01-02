"use client";

import { useState, type SubmitEvent } from "react";
import { ArrowRightIcon } from "lucide-react";

function ArchiveForm() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(event: SubmitEvent) {
    event.preventDefault();

    setMessage("This is a preview. No email has been collected");
    setEmail("");
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6 space-y-3">
      <label htmlFor="archive-email" className="sr-only">
        Email Address
      </label>

      <div className="flex items-center border-b border-foil">
        <input
          type="archive-email"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            setMessage("");
          }}
          placeholder="Enter email address"
          required
          autoComplete="off"
          className={[
            "min-h-12 w-full min-w-0",
            "bg-transparent text-body-sm text-canvas",
            "placeholder:text-neutral",
            "focus-on-dark",
          ].join(" ")}
        />

        <button
          type="submit"
          aria-label="Preview archive subscription"
          className={[
            "inline-flex size-12 shrink-0",
            "items-center justify-center",
            "text-canvas focus-on-dark",
            "transition-opacity hover:opacity-70",
            "motion-reduce:transition-none",
          ].join(" ")}
        >
          <ArrowRightIcon
            className="size-5"
            strokeWidth={1.5}
            aria-hidden="true"
          />
        </button>
      </div>

      <p className="text-caption text-neutral">
        Concept preview. No emails are collected.
      </p>

      <p role="status" className="text-caption text-canvas">
        {message}
      </p>
    </form>
  );
}

export default ArchiveForm;
