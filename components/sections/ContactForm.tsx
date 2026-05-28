"use client";

import { useState } from "react";

type Status = "idle" | "submitting" | "success" | "error";

const inputClass =
  "w-full rounded-xl border border-[var(--border)] bg-white/70 px-4 py-3 text-[var(--text-primary)] outline-none transition-colors placeholder:text-[var(--text-muted)] focus:border-navy focus:bg-white";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setError("");

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    if (!data.name || !data.email || !data.message) {
      setStatus("error");
      setError("Please complete the required fields.");
      return;
    }

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
      setError("Something went wrong. Please email us directly.");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-[var(--border)] bg-white/60 p-10 text-center">
        <h3 className="font-display text-2xl font-semibold">Thanks — we&rsquo;ll be in touch.</h3>
        <p className="mt-3 muted">
          Your message is in. Expect a reply within one business day.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-2 block text-sm font-medium">
            Name <span className="text-navy">*</span>
          </label>
          <input id="name" name="name" type="text" required className={inputClass} placeholder="Ada Lovelace" />
        </div>
        <div>
          <label htmlFor="email" className="mb-2 block text-sm font-medium">
            Work email <span className="text-navy">*</span>
          </label>
          <input id="email" name="email" type="email" required className={inputClass} placeholder="ada@company.com" />
        </div>
      </div>

      <div>
        <label htmlFor="company" className="mb-2 block text-sm font-medium">
          Company
        </label>
        <input id="company" name="company" type="text" className={inputClass} placeholder="Company, Inc." />
      </div>

      <div>
        <label htmlFor="message" className="mb-2 block text-sm font-medium">
          What are you deploying? <span className="text-navy">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className={inputClass}
          placeholder="Tell us about your models, stack, and what you're shipping."
        />
      </div>

      {status === "error" && <p className="text-sm text-red-700">{error}</p>}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex min-h-[52px] items-center justify-center rounded-full bg-navy px-8 py-4 font-display font-semibold text-cream transition-all hover:brightness-110 disabled:opacity-60"
      >
        {status === "submitting" ? "Sending…" : "Request access"}
      </button>
    </form>
  );
}
