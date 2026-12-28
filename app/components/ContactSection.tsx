"use client";

import { FormEvent, useState } from "react";
import { ArrowUpRightIcon, CheckCircleIcon } from "./Icons";

export type InquiryType =
  | "Brand or business"
  | "Creator"
  | "Event team"
  | "Press or media"
  | "Something else";

type ContactSectionProps = {
  inquiryType: InquiryType;
  onInquiryTypeChange: (value: InquiryType) => void;
};

type FormStatus =
  | { state: "idle" }
  | { state: "sending" }
  | { state: "success" }
  | { state: "error"; message: string };

export function ContactSection({
  inquiryType,
  onInquiryTypeChange,
}: ContactSectionProps) {
  const [status, setStatus] = useState<FormStatus>({ state: "idle" });

  const isBrand = inquiryType === "Brand or business";
  const isCreator = inquiryType === "Creator";

  async function submitInquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();

    if (name.length < 2) {
      setStatus({ state: "error", message: "Please enter your name (at least 2 characters)." });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus({ state: "error", message: "Please enter a valid email address." });
      return;
    }
    if (message.length < 10) {
      setStatus({
        state: "error",
        message: "Please include at least 10 characters in your message.",
      });
      return;
    }

    setStatus({ state: "sending" });
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, inquiryType, message }),
      });

      if (!response.ok) {
        const body = (await response.json().catch(() => null)) as { error?: string } | null;
        throw new Error(
          body?.error || "We couldn’t send that just now. Please try again shortly."
        );
      }

      setStatus({ state: "success" });
      form.reset();
    } catch (error) {
      setStatus({
        state: "error",
        message:
          error instanceof Error
            ? error.message
            : "We couldn’t send that just now. Please try again shortly.",
      });
    }
  }

  return (
    <section
      id="contact"
      className="container scroll-mt-12 grid gap-12 py-20 lg:grid-cols-12 lg:py-28"
    >
      <div className="lg:col-span-5">
        <h2 className="display text-4xl font-bold leading-[0.95] text-warm sm:text-6xl">
          {isBrand ? "Let’s plan" : "Let’s work"}{" "}
          <br />
          <span className="text-mint">{isBrand ? "your campaign." : "together."}</span>
        </h2>
        <p className="mt-6 max-w-[38ch] text-base leading-7 text-white/75">
          {isBrand
            ? "What would you like customers to do after they see your campaign? Share your goal and we’ll suggest creators and content ideas for your budget."
            : isCreator
              ? "Share your profile, audience and a recent post so we can consider you for upcoming brand partnerships."
              : "Tell us about your project, the audience you want to reach and any dates we should know."}
        </p>
        <p className="mt-10 border-t border-white/15 pt-5 text-xs font-medium text-white/60">
          Based in Ranchi · Working across Jharkhand
        </p>
      </div>

      <form
        onSubmit={submitInquiry}
        noValidate
        className="grid gap-5 rounded-2xl border border-white/15 bg-forest-elevated p-6 sm:p-8 lg:col-span-7"
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="grid gap-2 text-xs font-semibold text-white/85">
            <span>Your name</span>
            <input
              className="field"
              name="name"
              autoComplete="name"
              placeholder="Name"
              required
              minLength={2}
              maxLength={120}
            />
          </label>

          <label className="grid gap-2 text-xs font-semibold text-white/85">
            <span>Work email</span>
            <input
              className="field"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@company.com"
              required
              maxLength={254}
            />
          </label>
        </div>

        <label className="grid gap-2 text-xs font-semibold text-white/85">
          <span>I’m reaching out as</span>
          <select
            className="field"
            name="inquiryType"
            value={inquiryType}
            onChange={(event) => onInquiryTypeChange(event.target.value as InquiryType)}
          >
            <option value="Brand or business">Brand or business</option>
            <option value="Creator">Creator</option>
            <option value="Event team">Event team</option>
            <option value="Press or media">Press or media</option>
            <option value="Something else">Something else</option>
          </select>
        </label>

        <label className="grid gap-2 text-xs font-semibold text-white/85">
          <span>{isBrand ? "Campaign brief" : isCreator ? "Creator profile" : "Project details"}</span>
          <textarea
            className="field min-h-[124px] resize-y"
            name="message"
            placeholder={isBrand
              ? "Your brand, product, target customers, budget and launch date"
              : isCreator ? "Profile link, audience and examples of your work" : "What would you like to promote?"}
            required
            minLength={10}
            maxLength={5000}
          />
        </label>

        <div className="flex flex-wrap items-center gap-4 pt-1">
          <button
            className="button"
            type="submit"
            disabled={status.state === "sending"}
          >
            {status.state === "sending" ? "Sending…" : isBrand ? "Send campaign brief" : "Send inquiry"}
            <ArrowUpRightIcon className="h-4 w-4" />
          </button>

          <div aria-live="polite" className="text-xs leading-5">
            {status.state === "success" ? (
              <span className="inline-flex items-center gap-2 font-medium text-mint">
                <CheckCircleIcon className="h-4 w-4 shrink-0" />
                Thanks, we’ve received your message.
              </span>
            ) : status.state === "error" ? (
              <span className="font-medium text-[#ffb4a2]">{status.message}</span>
            ) : (
              <span className="text-white/65">We’ll get back to you soon.</span>
            )}
          </div>
        </div>
      </form>
    </section>
  );
}
