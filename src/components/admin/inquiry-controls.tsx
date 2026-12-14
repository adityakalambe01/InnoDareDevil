"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Select, Textarea } from "@/components/ui/input";

const statuses = ["new", "contacted", "in-discussion", "proposal-sent", "converted", "rejected", "closed"] as const;

export function InquiryControls({
  id,
  status,
  inquiryType = "project",
}: {
  id: string;
  status: string;
  inquiryType?: "project" | "contact";
}) {
  const router = useRouter();
  const [nextStatus, setNextStatus] = useState(status);
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState("");

  async function save() {
    if (busy || (nextStatus === status && !note.trim())) return;
    setBusy(true);
    setFeedback("");
    try {
      const response = await fetch(`/api/admin/inquiries/${encodeURIComponent(id)}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: inquiryType, ...(nextStatus !== status ? { status: nextStatus } : {}), ...(note.trim() ? { note: note.trim() } : {}) }),
      });
      const result = await response.json() as { error?: { message?: string } };
      if (!response.ok) throw new Error(result.error?.message ?? "The inquiry could not be updated.");
      setNote("");
      setFeedback("Saved");
      router.refresh();
    } catch (error) {
      setFeedback(error instanceof Error ? error.message : "The inquiry could not be updated.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="min-w-64 space-y-2">
      <label className="sr-only" htmlFor={`inquiry-status-${id}`}>Inquiry status</label>
      <Select id={`inquiry-status-${id}`} onChange={(event) => setNextStatus(event.target.value)} value={nextStatus}>
        {statuses.map((item) => <option key={item} value={item}>{item.replaceAll("-", " ")}</option>)}
      </Select>
      <label className="sr-only" htmlFor={`inquiry-note-${id}`}>Add internal note</label>
      <Textarea id={`inquiry-note-${id}`} maxLength={5000} onChange={(event) => setNote(event.target.value)} placeholder="Add an internal note…" rows={2} value={note} />
      <div className="flex items-center gap-3"><Button disabled={busy || (nextStatus === status && !note.trim())} onClick={save} size="sm">{busy ? "Saving…" : "Save"}</Button><p aria-live="polite" className="text-xs text-slate-500 dark:text-white/50" role="status">{feedback}</p></div>
    </div>
  );
}
