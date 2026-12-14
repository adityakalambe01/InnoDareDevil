"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const QUICK_SCOPES = [
  { label: "Custom SaaS", value: "Custom Software / SaaS" },
  { label: "Applied AI / RAG", value: "Applied AI & RAG" },
  { label: "IndiChat Organization", value: "IndiChat for Organization" },
  { label: "Dedicated Squad", value: "Dedicated Engineering Squad" },
];

export default function ContactPage() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [projectType, setProjectType] = useState("");
  const [timeline, setTimeline] = useState("");
  const [message, setMessage] = useState("");
  const [nda, setNda] = useState(false);
  const [consent, setConsent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{ kind: "ok" | "err"; text: string } | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus(null);

    if (
      fullName.trim().length < 2 ||
      !email.includes("@") ||
      !projectType.trim() ||
      message.trim().length < 20 ||
      !consent
    ) {
      setStatus({
        kind: "err",
        text: "Please complete name, valid email, scope, a 20+ character project brief, and consent.",
      });
      return;
    }

    setSubmitting(true);
    try {
      const payloadMessage = nda
        ? `[Mutual NDA Requested]\n\n${message.trim()}`
        : message.trim();

      const res = await fetch("/api/inquiries/project", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: fullName.trim(),
          email: email.trim(),
          phone: phone.trim(),
          company: company.trim(),
          projectType: projectType.trim(),
          timeline: timeline.trim(),
          message: payloadMessage,
          consent: true,
          website: "",
        }),
      });

      if (res.ok) {
        setStatus({
          kind: "ok",
          text: "Inquiry submitted! Our engineering team will review and respond with concrete next steps.",
        });
        setFullName("");
        setEmail("");
        setCompany("");
        setPhone("");
        setProjectType("");
        setTimeline("");
        setMessage("");
        setNda(false);
        setConsent(false);
      } else {
        const data = (await res.json().catch(() => null)) as
          | { error?: { message?: string } }
          | null;
        setStatus({
          kind: "err",
          text: data?.error?.message || "Could not submit inquiry. Please check fields and try again.",
        });
      }
    } catch {
      setStatus({
        kind: "err",
        text: "Network error while submitting inquiry. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main id="top" className="flex-1">
      <section className="border-b border-slate-200 bg-gradient-to-b from-white to-slate-50 py-16 md:py-22">
        <div className="mx-auto max-w-[1260px] px-6">
          <nav className="mb-5 flex items-center gap-2 font-mono text-[0.76rem] text-slate-500" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-slate-950">Home</Link>
            <span>/</span>
            <span className="text-slate-900">Contact</span>
          </nav>
          <span className="eyebrow-line">01 // Project Scoping</span>
          <h1 className="mt-3 text-[2.5rem] font-extrabold leading-[1.06] tracking-[-0.04em] text-slate-950 md:text-[3.5rem]">
            What Are We
            <br />
            <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
              Building Next?
            </span>
          </h1>
          <p className="mt-4 max-w-[660px] text-[1.05rem] text-slate-600">
            Share your technical goals, target stack, or interest in IndiChat for Organization—our
            engineering team will review and respond with concrete next steps.
          </p>
        </div>
      </section>

      <section className="bg-[#07090f] py-16 text-white md:py-20">
        <div className="mx-auto grid max-w-[1260px] gap-10 px-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="grid content-start gap-4">
            <div>
              <span className="eyebrow-line eyebrow-line-dark">02 // What Happens Next</span>
              <h2 className="mt-3 text-[2rem] font-extrabold tracking-[-0.03em] text-white">
                Transparent Technical Discovery.
              </h2>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#0d111a] p-5">
              <strong className="text-white">01. Scope &amp; Mutual NDA</strong>
              <p className="mt-1 text-[0.88rem] text-slate-400">
                Optional mutual NDA execution prior to deep architectural or business spec sharing.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-[#0d111a] p-5">
              <strong className="text-white">02. Architecture &amp; Milestone Plan</strong>
              <p className="mt-1 text-[0.88rem] text-slate-400">
                Clear stack recommendations, data/security boundaries, and realistic delivery
                milestones.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-[#0d111a] p-5">
              <strong className="text-white">03. Full Source IP Ownership</strong>
              <p className="mt-1 text-[0.88rem] text-slate-400">
                100% client ownership of repositories, schemas, and cloud environments from day one.
              </p>
            </div>

            <div className="pt-2">
              <div className="font-mono text-[0.72rem] text-slate-400">
                QUICK SELECT FOCUS (AUTO-FILLS FORM)
              </div>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {QUICK_SCOPES.map((chip) => (
                  <button
                    key={chip.value}
                    type="button"
                    onClick={() => setProjectType(chip.value)}
                    className={cn(
                      "rounded-full border px-3.5 py-1.5 text-[0.82rem] font-semibold transition",
                      projectType === chip.value
                        ? "border-indigo-500 bg-indigo-600 text-white"
                        : "border-white/15 bg-white/5 text-slate-300 hover:bg-white/10"
                    )}
                  >
                    {chip.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-[22px] border border-white/10 bg-[#0d111a] p-7 md:p-8">
            <h3 className="text-[1.3rem] font-bold text-white">Project Inquiry Form</h3>
            <p className="mt-1 text-[0.84rem] text-slate-400">
              Submits directly to{" "}
              <code className="font-mono text-indigo-300">POST /api/inquiries/project</code>.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="inq-name" className="block text-[0.84rem] font-semibold text-slate-200">
                    Full Name *
                  </label>
                  <input
                    id="inq-name"
                    type="text"
                    required
                    minLength={2}
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your name"
                    className="mt-1.5 h-11 w-full rounded-[10px] border border-white/15 bg-[#07090f] px-3.5 text-[0.92rem] text-white placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="inq-email" className="block text-[0.84rem] font-semibold text-slate-200">
                    Work Email *
                  </label>
                  <input
                    id="inq-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="mt-1.5 h-11 w-full rounded-[10px] border border-white/15 bg-[#07090f] px-3.5 text-[0.92rem] text-white placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="inq-company" className="block text-[0.84rem] font-semibold text-slate-200">
                    Company (Optional)
                  </label>
                  <input
                    id="inq-company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Company or startup"
                    className="mt-1.5 h-11 w-full rounded-[10px] border border-white/15 bg-[#07090f] px-3.5 text-[0.92rem] text-white placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="inq-phone" className="block text-[0.84rem] font-semibold text-slate-200">
                    Phone (Optional)
                  </label>
                  <input
                    id="inq-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+1 / +91 ..."
                    className="mt-1.5 h-11 w-full rounded-[10px] border border-white/15 bg-[#07090f] px-3.5 text-[0.92rem] text-white placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="inq-type" className="block text-[0.84rem] font-semibold text-slate-200">
                    Scope / Product Interest *
                  </label>
                  <select
                    id="inq-type"
                    required
                    value={projectType}
                    onChange={(e) => setProjectType(e.target.value)}
                    className="mt-1.5 h-11 w-full rounded-[10px] border border-white/15 bg-[#07090f] px-3.5 text-[0.92rem] text-white focus:border-indigo-500 focus:outline-none"
                  >
                    <option value="">Select scope...</option>
                    <option value="Custom Software / SaaS">Custom Software / SaaS</option>
                    <option value="Applied AI & RAG">Applied AI &amp; RAG Systems</option>
                    <option value="Dedicated Engineering Squad">Dedicated Engineering Squad</option>
                    <option value="IndiChat for Organization">IndiChat for Organization</option>
                    <option value="Cloud, DevOps & Observability">Cloud, DevOps &amp; Observability</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="inq-timeline" className="block text-[0.84rem] font-semibold text-slate-200">
                    Timeline (Optional)
                  </label>
                  <input
                    id="inq-timeline"
                    type="text"
                    value={timeline}
                    onChange={(e) => setTimeline(e.target.value)}
                    placeholder="e.g. Immediate / Q1 2027"
                    className="mt-1.5 h-11 w-full rounded-[10px] border border-white/15 bg-[#07090f] px-3.5 text-[0.92rem] text-white placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="inq-msg" className="block text-[0.84rem] font-semibold text-slate-200">
                    Project Details *
                  </label>
                  <textarea
                    id="inq-msg"
                    rows={5}
                    required
                    minLength={20}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Describe your goals, stack, or team size (minimum 20 characters)..."
                    className="mt-1.5 w-full rounded-[10px] border border-white/15 bg-[#07090f] p-3.5 text-[0.92rem] text-white placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none"
                  />
                </div>
              </div>

              <label className="mt-4 flex items-center gap-2.5 text-[0.86rem] text-slate-300">
                <input
                  type="checkbox"
                  checked={nda}
                  onChange={(e) => setNda(e.target.checked)}
                  className="h-4 w-4 rounded border-white/20 accent-indigo-600"
                />
                <span>Send me a mutual NDA before sharing detailed specs</span>
              </label>

              <label className="mt-2.5 flex items-center gap-2.5 text-[0.86rem] text-slate-300">
                <input
                  type="checkbox"
                  required
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="h-4 w-4 rounded border-white/20 accent-indigo-600"
                />
                <span>I agree that InnoDareDevil may use these details to respond to my inquiry.</span>
              </label>

              <button
                type="submit"
                disabled={submitting}
                className="mt-5 inline-flex h-12 w-full items-center justify-center rounded-[12px] bg-indigo-600 px-6 text-[0.95rem] font-semibold text-white transition hover:bg-indigo-500 disabled:opacity-60"
              >
                {submitting ? "Sending..." : "Send Project Inquiry →"}
              </button>

              {status && (
                <div
                  role="status"
                  aria-live="polite"
                  className={cn(
                    "mt-4 rounded-xl border px-4 py-3 text-[0.88rem]",
                    status.kind === "ok"
                      ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-200"
                      : "border-rose-500/40 bg-rose-500/15 text-rose-200"
                  )}
                >
                  {status.text}
                </div>
              )}
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
