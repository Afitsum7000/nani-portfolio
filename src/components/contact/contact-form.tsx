"use client";

import { useState } from "react";
import { siteContent } from "@/lib/site";
import { cn } from "@/lib/utils";

const initial = { name: "", email: "", company: "", message: "" };

export function ContactForm() {
  const { contact } = siteContent;
  const [form, setForm] = useState(initial);
  const [status, setStatus] = useState<"idle" | "sent">("idle");

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio inquiry from ${form.name || "website visitor"}`,
    );
    const lines = [
      form.name && `Name: ${form.name}`,
      form.email && `Email: ${form.email}`,
      form.company && `Company: ${form.company}`,
      "",
      form.message || "—",
    ]
      .filter(Boolean)
      .join("\n");
    const body = encodeURIComponent(lines);
    setStatus("sent");
    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
  };

  return (
    <form
      onSubmit={onSubmit}
      className="space-y-6"
      noValidate
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor="name" className="text-sm font-medium text-foreground">
            Full name
          </label>
          <input
            id="name"
            name="name"
            autoComplete="name"
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            className={cn(
              "w-full rounded-xl border border-border/80 bg-background/60 px-4 py-3 text-sm text-foreground shadow-inner shadow-black/5 outline-none transition",
              "placeholder:text-muted focus:border-accent focus:ring-2 focus:ring-accent/25",
            )}
            placeholder="Helen Tigistu"
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="email" className="text-sm font-medium text-foreground">
            Work email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
            className={cn(
              "w-full rounded-xl border border-border/80 bg-background/60 px-4 py-3 text-sm text-foreground shadow-inner shadow-black/5 outline-none transition",
              "placeholder:text-muted focus:border-accent focus:ring-2 focus:ring-accent/25",
            )}
            placeholder="you@company.com"
          />
        </div>
      </div>

      <div className="space-y-2">
        <label htmlFor="company" className="text-sm font-medium text-foreground">
          Company / bank (optional)
        </label>
        <input
          id="company"
          name="company"
          autoComplete="organization"
          value={form.company}
          onChange={(e) => setForm((f) => ({ ...f, company: e.target.value }))}
          className={cn(
            "w-full rounded-xl border border-border/80 bg-background/60 px-4 py-3 text-sm text-foreground shadow-inner shadow-black/5 outline-none transition",
            "placeholder:text-muted focus:border-accent focus:ring-2 focus:ring-accent/25",
          )}
          placeholder="Dashen Bank, FinServ, etc."
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="message" className="text-sm font-medium text-foreground">
          How can we collaborate?
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={6}
          value={form.message}
          onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
          className={cn(
            "w-full rounded-xl border border-border/80 bg-background/60 px-4 py-3 text-sm text-foreground shadow-inner shadow-black/5 outline-none transition",
            "placeholder:text-muted focus:border-accent focus:ring-2 focus:ring-accent/25",
          )}
          placeholder="Share context on the product initiative, hiring role, or partnership opportunity."
        />
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          className="inline-flex min-h-11 items-center justify-center rounded-full bg-accent px-6 text-sm font-semibold text-white shadow-lg shadow-teal-500/25 transition hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          Compose email
        </button>
        <a
          href={`mailto:${contact.email}`}
          className="text-sm font-semibold text-muted underline-offset-4 hover:text-accent hover:underline"
        >
          Or email {contact.email} directly
        </a>
      </div>

      {status === "sent" ? (
        <p className="text-sm text-muted" role="status">
          Opening your mail client—if nothing happens, email {contact.email} manually.
        </p>
      ) : (
        <p className="text-sm text-muted">
          Submissions open your preferred mail app with a pre-filled message. No data is stored on
          this site.
        </p>
      )}
    </form>
  );
}
