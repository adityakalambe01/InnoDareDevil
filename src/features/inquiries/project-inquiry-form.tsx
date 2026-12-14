"use client";

import { FormEvent, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";

export function ProjectInquiryForm() {
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    setPending(true);
    setMessage("");
    const form = event.currentTarget;
    const values = new FormData(form);
    const payload = { ...Object.fromEntries(values.entries()), consent: values.get("consent") === "on" };
    try {
      const response = await fetch("/api/inquiries/project", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await response.json() as { error?: { message?: string } };
      if (!response.ok) throw new Error(data.error?.message ?? "We could not send your inquiry. Please try again.");
      form.reset();
      setSent(true);
      setMessage("Thanks for reaching out. Your project inquiry has been received.");
    } catch (error) {
      setSent(false);
      setMessage(error instanceof Error ? error.message : "We could not send your inquiry. Please try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form className="space-y-5" onSubmit={submit}>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full name"><Input autoComplete="name" id="inquiry-name" name="fullName" required minLength={2} maxLength={160} /></Field>
        <Field label="Email"><Input autoComplete="email" id="inquiry-email" name="email" type="email" required maxLength={254} /></Field>
        <Field label="Phone (optional)"><Input autoComplete="tel" id="inquiry-phone" name="phone" type="tel" maxLength={40} /></Field>
        <Field label="Company (optional)"><Input autoComplete="organization" id="inquiry-company" name="company" maxLength={180} /></Field>
        <Field label="Project type"><Input id="inquiry-project-type" name="projectType" required minLength={2} maxLength={120} placeholder="Website, AI, SaaS…" /></Field>
        <Field label="Budget (optional)"><Input id="inquiry-budget" name="budget" maxLength={80} /></Field>
        <Field label="Timeline (optional)"><Input id="inquiry-timeline" name="timeline" maxLength={120} /></Field>
      </div>
      <Field label="Tell us about your project"><Textarea id="inquiry-message" name="message" required minLength={20} maxLength={20_000} rows={6} /></Field>
      <div aria-hidden="true" className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden">
        <label htmlFor="company-website">Leave this field empty</label>
        <input autoComplete="off" id="company-website" name="website" tabIndex={-1} />
      </div>
      <label className="flex items-start gap-3 text-sm text-slate-700 dark:text-white/65">
        <input className="mt-1 accent-indigo-600 dark:accent-violet-400" name="consent" required type="checkbox" />
        <span>I agree that InnoDareDevil may use these details to respond to my inquiry.</span>
      </label>
      <div className="flex flex-wrap items-center gap-4">
        <Button disabled={pending} type="submit">{pending ? "Sending…" : "Send project inquiry"}</Button>
        {message && <p aria-live="polite" className={`text-sm ${sent ? "text-emerald-600 dark:text-emerald-300" : "text-slate-600 dark:text-white/65"}`} role="status">{message}</p>}
      </div>
    </form>
  );
}

function Field({ label, children }: { label: string; children: React.ReactElement<{ id?: string }> }) {
  return <div className="space-y-2"><label className="block text-sm font-medium text-slate-800 dark:text-white/75" htmlFor={children.props.id}>{label}</label>{children}</div>;
}
