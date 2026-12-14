"use client";

import { useState, type FormEvent } from "react";

const SUPPORT_EMAIL = "worldwise@sascoaustralia.com";

const field =
  "mt-1.5 w-full rounded-xl border-2 border-gray-100 bg-white px-4 py-3 text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-sky focus:ring-4 focus:ring-sky/25 disabled:opacity-60";
const label = "block text-left text-sm font-semibold text-gray-700";

type Status = "idle" | "sending" | "sent" | "error";

/** Posts to /api/interest, which emails the enquiry to the WorldWise inbox. */
export function InterestForm() {
  const [status, setStatus] = useState<Status>("idle");

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setStatus("sending");
    try {
      const response = await fetch("/api/interest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error(String(response.status));
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  if (status === "sent") {
    return (
      <div className="rounded-3xl bg-white/90 p-8 text-center shadow-md" role="status">
        <div className="text-4xl">🎉</div>
        <h3 className="mt-3 text-2xl font-bold text-gray-800">Thanks for your interest!</h3>
        <p className="mt-2 text-gray-600">
          We&apos;ll be in touch at the email address you gave us.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-5 text-sm font-semibold text-sky-700 underline-offset-2 hover:underline"
        >
          Send another
        </button>
      </div>
    );
  }

  const sending = status === "sending";

  return (
    <form onSubmit={onSubmit} className="relative space-y-4 rounded-3xl bg-white/90 p-6 shadow-md sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className={label}>
          Your name
          <input name="name" required maxLength={120} autoComplete="name" disabled={sending} className={field} />
        </label>
        <label className={label}>
          Email
          <input
            name="email"
            type="email"
            required
            maxLength={200}
            autoComplete="email"
            disabled={sending}
            className={field}
          />
        </label>
        <label className={label}>
          School
          <input name="school" required maxLength={160} autoComplete="organization" disabled={sending} className={field} />
        </label>
        <label className={label}>
          Your role <span className="font-normal text-gray-400">(optional)</span>
          <input
            name="role"
            maxLength={80}
            autoComplete="organization-title"
            placeholder="e.g. Teacher, Principal"
            disabled={sending}
            className={field}
          />
        </label>
      </div>
      <label className={label}>
        Anything you&apos;d like us to know? <span className="font-normal text-gray-400">(optional)</span>
        <textarea name="message" rows={4} maxLength={5000} disabled={sending} className={field} />
      </label>

      {/* Spam trap: hidden from people, tempting to bots */}
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {status === "error" && (
        <p className="rounded-xl bg-red-50 px-4 py-3 text-left text-sm text-red-800" role="alert">
          Sorry, that didn&apos;t send. Please try again, or email us at{" "}
          <a href={`mailto:${SUPPORT_EMAIL}`} className="font-semibold underline">
            {SUPPORT_EMAIL}
          </a>
          .
        </p>
      )}

      <div className="flex flex-col items-center gap-3 pt-2">
        <button
          type="submit"
          disabled={sending}
          className="rounded-full bg-lime-dark px-8 py-4 text-lg font-semibold text-white shadow-lg shadow-lime/40 hover:bg-lime transition-colors disabled:opacity-70"
        >
          {sending ? "Sending…" : "Register your school's interest"}
        </button>
        <p className="text-xs text-gray-500">We only use your details to reply to you.</p>
      </div>
    </form>
  );
}
