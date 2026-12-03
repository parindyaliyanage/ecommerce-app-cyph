"use client";

import { type FormEvent, useState } from "react";
import { MailIcon } from "@/components/icons";
import { ApiError } from "@/lib/api/client";
import { subscribeToNewsletter } from "@/lib/api/newsletter";

type Status = { type: "idle" } | { type: "sending" } | { type: "success" } | { type: "error"; message: string };

export default function NewsletterBanner() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>({ type: "idle" });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus({ type: "sending" });
    try {
      await subscribeToNewsletter(email);
      setStatus({ type: "success" });
      setEmail("");
    } catch (error) {
      // The backend explains what went wrong, for example "This email is already subscribed"
      const message = error instanceof ApiError ? error.message : "Something went wrong. Please try again.";
      setStatus({ type: "error", message });
    }
  }

  return (
    <section
      id="newsletter"
      className="flex flex-col gap-8 rounded-card bg-black px-6 py-8 text-white lg:flex-row lg:items-center lg:justify-between lg:px-16 lg:py-9"
    >
      <h2 className="max-w-[550px] font-display text-[32px] leading-tight uppercase lg:text-[40px]">
        Stay upto date about our latest offers
      </h2>

      <form onSubmit={handleSubmit} className="flex w-full flex-col gap-3.5 lg:w-[350px]">
        <label className="flex items-center gap-3 rounded-full bg-white px-4 py-3 text-black">
          <MailIcon width={20} height={20} className="shrink-0 text-muted" />
          <input
            type="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Enter your email address"
            aria-label="Email address"
            className="w-full bg-transparent outline-none placeholder:text-muted"
          />
        </label>
        <button
          type="submit"
          disabled={status.type === "sending"}
          className="rounded-full bg-white px-4 py-3 font-medium text-black hover:bg-surface disabled:opacity-60"
        >
          {status.type === "sending" ? "Subscribing..." : "Subscribe to Newsletter"}
        </button>

        {/* role="status" makes screen readers announce the result */}
        <p role="status" className="min-h-5 text-sm">
          {status.type === "success" && "Thanks for subscribing!"}
          {status.type === "error" && <span className="text-sale">{status.message}</span>}
        </p>
      </form>
    </section>
  );
}
