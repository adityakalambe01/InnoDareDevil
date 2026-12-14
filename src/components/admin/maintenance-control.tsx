"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { AlertTriangle, CheckCircle2, ExternalLink, Wrench } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import { useToast } from "@/components/ui/toast";

const DEFAULT_MESSAGE =
  "We are performing scheduled infrastructure upgrades to keep InnoDareDevil fast, secure, and reliable. Thank you for your patience.";

export function MaintenanceControl() {
  const { notify } = useToast();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [enabled, setEnabled] = useState(false);
  const [envForced, setEnvForced] = useState(false);
  const [message, setMessage] = useState(DEFAULT_MESSAGE);
  const [eta, setEta] = useState("");

  useEffect(() => {
    let active = true;
    fetch("/api/admin/maintenance", { cache: "no-store" })
      .then(async (res) => {
        if (!res.ok) throw new Error("Failed to load maintenance status.");
        return res.json() as Promise<{
          enabled: boolean;
          message: string;
          eta: string;
          envForced?: boolean;
        }>;
      })
      .then((data) => {
        if (!active) return;
        setEnabled(Boolean(data.enabled));
        setEnvForced(Boolean(data.envForced));
        setMessage(data.message || DEFAULT_MESSAGE);
        setEta(data.eta || "");
      })
      .catch(() => {
        if (active) notify("Could not load maintenance settings.", "error");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [notify]);

  async function save(e: FormEvent) {
    e.preventDefault();
    if (saving) return;
    setSaving(true);
    try {
      const res = await fetch("/api/admin/maintenance", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ enabled, message, eta }),
      });
      const data = (await res.json()) as {
        enabled?: boolean;
        message?: string;
        eta?: string;
        error?: { message?: string };
      };
      if (!res.ok) {
        throw new Error(data.error?.message ?? "Could not update maintenance mode.");
      }
      setEnabled(Boolean(data.enabled));
      setMessage(data.message || DEFAULT_MESSAGE);
      setEta(data.eta || "");
      notify(
        data.enabled
          ? "Maintenance mode enabled for public website routes."
          : "Maintenance mode disabled. Public site is live.",
        "success",
      );
    } catch (error) {
      notify(
        error instanceof Error ? error.message : "Could not update maintenance mode.",
        "error",
      );
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-white/[0.03]">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600 dark:bg-amber-500/15 dark:text-amber-300">
            <Wrench className="h-5 w-5" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <h2 className="text-lg font-bold text-slate-950 dark:text-white">
                Maintenance Mode
              </h2>
              <span
                className={
                  enabled || envForced
                    ? "inline-flex items-center gap-1.5 rounded-full border border-amber-300 bg-amber-50 px-2.5 py-0.5 font-mono text-[0.7rem] font-semibold text-amber-800 dark:border-amber-400/30 dark:bg-amber-500/15 dark:text-amber-300"
                    : "inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 font-mono text-[0.7rem] font-semibold text-emerald-700 dark:border-emerald-400/30 dark:bg-emerald-500/15 dark:text-emerald-300"
                }
              >
                {enabled || envForced ? (
                  <>
                    <AlertTriangle className="h-3 w-3" />
                    ACTIVE
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="h-3 w-3" />
                    SITE LIVE
                  </>
                )}
              </span>
            </div>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Show a maintenance screen on public website routes while keeping{" "}
              <code className="font-mono text-xs">/admin</code> accessible.
            </p>
          </div>
        </div>

        <Link
          href="/maintenance"
          target="_blank"
          className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-300 px-3 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-white/15 dark:text-slate-200 dark:hover:bg-white/10"
        >
          Preview Maintenance UI
          <ExternalLink className="h-3.5 w-3.5" />
        </Link>
      </div>

      {envForced && (
        <div className="mt-4 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-xs text-amber-900 dark:border-amber-400/30 dark:bg-amber-500/10 dark:text-amber-200">
          <strong>Environment override active:</strong> <code>MAINTENANCE_MODE=true</code> is set in
          server environment variables and takes precedence over database settings.
        </div>
      )}

      <form onSubmit={save} className="mt-6 space-y-4">
        <label className="flex cursor-pointer items-center justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 dark:border-white/10 dark:bg-white/[0.02]">
          <div>
            <div className="text-sm font-semibold text-slate-950 dark:text-white">
              Enable Public Maintenance Mode
            </div>
            <div className="text-xs text-slate-600 dark:text-slate-400">
              Visitors on public pages will see the maintenance page instead of the website.
            </div>
          </div>
          <input
            type="checkbox"
            disabled={loading}
            checked={enabled}
            onChange={(e) => setEnabled(e.target.checked)}
            className="h-5 w-5 accent-indigo-600"
          />
        </label>

        <div className="grid gap-4 sm:grid-cols-[1fr_260px]">
          <div>
            <label
              htmlFor="maintenance-message"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400"
            >
              Public Notice Message
            </label>
            <Textarea
              id="maintenance-message"
              rows={3}
              required
              minLength={10}
              maxLength={1000}
              disabled={loading}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </div>

          <div>
            <label
              htmlFor="maintenance-eta"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400"
            >
              Estimated Return (Optional)
            </label>
            <Input
              id="maintenance-eta"
              maxLength={120}
              disabled={loading}
              value={eta}
              onChange={(e) => setEta(e.target.value)}
              placeholder="e.g. ~30 mins or 14:00 UTC"
            />
          </div>
        </div>

        <div className="flex justify-end">
          <Button type="submit" disabled={loading || saving}>
            {saving ? "Saving…" : "Save Maintenance Settings"}
          </Button>
        </div>
      </form>
    </section>
  );
}
