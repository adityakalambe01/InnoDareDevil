"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Database, RefreshCw } from "lucide-react";
import { SEED_TARGET_OPTIONS, type SeedTarget } from "@/lib/seed/targets";
import { useToast } from "@/components/ui/toast";

export function SeedManager() {
  const router = useRouter();
  const { notify } = useToast();
  const [target, setTarget] = useState<SeedTarget>("all");
  const [override, setOverride] = useState(false);
  const [running, setRunning] = useState(false);
  const [lastResult, setLastResult] = useState<string | null>(null);

  const selected = SEED_TARGET_OPTIONS.find((o) => o.id === target) ?? SEED_TARGET_OPTIONS[0];

  async function handleRunSeed() {
    setRunning(true);
    setLastResult(null);
    try {
      const res = await fetch("/api/admin/seed", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ target, override }),
      });
      const data = (await res.json().catch(() => null)) as
        | { ok?: boolean; message?: string; error?: { message?: string } }
        | null;

      if (!res.ok || !data?.ok) {
        const msg = data?.error?.message || "Seed operation failed.";
        notify(msg, "error");
        setLastResult(msg);
        return;
      }

      const msg = data.message || "Seed completed.";
      notify(msg, "success");
      setLastResult(msg);
      router.refresh();
    } catch {
      notify("Network error while running seeder.", "error");
    } finally {
      setRunning(false);
    }
  }

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-2xs dark:border-white/10 dark:bg-[#0d111a]">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-700 dark:bg-white/5 dark:text-slate-300">
            <Database className="h-4 w-4" />
          </div>
          <div>
            <h2 className="text-base font-semibold text-slate-950 dark:text-white">
              Seed &amp; Reset Website Content
            </h2>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              Seed missing records or reset a specific section, page, or the complete website back to
              defaults.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-[1fr_auto] md:items-end">
        <div className="space-y-1.5">
          <label
            htmlFor="seed-target-select"
            className="block text-xs font-medium text-slate-700 dark:text-slate-300"
          >
            Target Scope
          </label>
          <select
            id="seed-target-select"
            value={target}
            onChange={(e) => setTarget(e.target.value as SeedTarget)}
            className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-950 focus:border-indigo-500 focus:outline-none dark:border-white/15 dark:bg-[#07090f] dark:text-white"
          >
            {(["Complete", "Pages", "Home Sections"] as const).map((group) => (
              <optgroup key={group} label={group}>
                {SEED_TARGET_OPTIONS.filter((o) => o.group === group).map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
          <p className="text-xs text-slate-500 dark:text-slate-400">{selected.description}</p>
        </div>

        <button
          type="button"
          onClick={handleRunSeed}
          disabled={running}
          className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 text-xs font-semibold text-white transition hover:bg-slate-800 disabled:opacity-50 dark:bg-red-600 dark:hover:bg-red-500"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${running ? "animate-spin" : ""}`} />
          {running
            ? "Running..."
            : override
              ? "Override & Reseed"
              : "Seed Missing Data"}
        </button>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-white/10">
        <label className="flex cursor-pointer items-center gap-2.5 text-xs text-slate-700 dark:text-slate-300">
          <input
            type="checkbox"
            checked={override}
            onChange={(e) => setOverride(e.target.checked)}
            className="h-4 w-4 rounded border-slate-300 accent-red-600"
          />
          <span>
            <strong>Override existing data</strong> (deletes current records in the selected scope
            before reseeding; preserves admin users &amp; inquiries)
          </span>
        </label>

        {lastResult && (
          <span className="font-mono text-xs text-emerald-600 dark:text-emerald-400">
            {lastResult}
          </span>
        )}
      </div>
    </div>
  );
}
