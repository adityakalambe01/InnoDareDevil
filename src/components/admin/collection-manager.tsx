"use client";

import { useState, useEffect, type FormEvent } from "react";

export interface EntityTabDef {
  key: string;
  label: string;
  allowCreate: boolean;
  allowDelete: boolean;
  sampleJson: string;
  titleField: string;
  subtitleField?: string;
}

export function CollectionManager({ tabs }: { tabs: EntityTabDef[] }) {
  const [activeKey, setActiveKey] = useState(tabs[0].key);
  const activeTab = tabs.find((t) => t.key === activeKey) ?? tabs[0];

  const [items, setItems] = useState<Array<Record<string, unknown>>>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [q, setQ] = useState("");
  const [order, setOrder] = useState<"asc" | "desc">("asc");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [jsonInput, setJsonInput] = useState(activeTab.sampleJson);

  async function reload(targetEntity = activeKey, targetPage = page, targetQ = q, targetOrder = order) {
    setError(null);
    const params = new URLSearchParams({
      page: String(targetPage),
      limit: "20",
      order: targetOrder,
      ...(targetQ.trim() ? { q: targetQ.trim() } : {}),
    });
    const res = await fetch(`/api/admin/collections/${targetEntity}?${params.toString()}`);
    const data = (await res.json().catch(() => null)) as {
      items?: Array<Record<string, unknown>>;
      total?: number;
      error?: { message?: string };
    } | null;
    if (!res.ok) {
      setError(data?.error?.message ?? "Could not load records.");
      setItems([]);
      setTotal(0);
    } else {
      setItems(data?.items ?? []);
      setTotal(data?.total ?? 0);
    }
    setLoading(false);
  }

  useEffect(() => {
    let mounted = true;
    (async () => {
      const params = new URLSearchParams({
        page: String(page),
        limit: "20",
        order,
        ...(q.trim() ? { q: q.trim() } : {}),
      });
      try {
        const res = await fetch(`/api/admin/collections/${activeKey}?${params.toString()}`);
        if (!mounted) return;
        const data = (await res.json().catch(() => null)) as {
          items?: Array<Record<string, unknown>>;
          total?: number;
          error?: { message?: string };
        } | null;
        if (!res.ok) {
          setError(data?.error?.message ?? "Could not load records.");
          setItems([]);
          setTotal(0);
        } else {
          setError(null);
          setItems(data?.items ?? []);
          setTotal(data?.total ?? 0);
        }
      } catch {
        if (mounted) setError("Network error while loading records.");
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, [activeKey, page, q, order]);

  function switchTab(nextKey: string) {
    const tab = tabs.find((t) => t.key === nextKey) ?? tabs[0];
    setActiveKey(nextKey);
    setPage(1);
    setQ("");
    setEditingId(null);
    setFeedback(null);
    setError(null);
    setJsonInput(tab.sampleJson);
    setLoading(true);
  }

  async function handleSave(e: FormEvent) {
    e.preventDefault();
    setFeedback(null);
    setError(null);
    let parsed: unknown;
    try {
      parsed = JSON.parse(jsonInput);
    } catch {
      setError("Invalid JSON payload.");
      return;
    }

    const res = await fetch(
      editingId
        ? `/api/admin/collections/${activeKey}/${editingId}`
        : `/api/admin/collections/${activeKey}`,
      {
        method: editingId ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed),
      },
    );
    const data = (await res.json().catch(() => null)) as { error?: { message?: string } } | null;
    if (!res.ok) {
      setError(data?.error?.message ?? "Save failed.");
      return;
    }
    setFeedback(editingId ? "Record updated." : "Record created.");
    setEditingId(null);
    setJsonInput(activeTab.sampleJson);
    await reload();
  }

  async function handleDelete(id: string) {
    if (!window.confirm("Delete this record permanently?")) return;
    setFeedback(null);
    setError(null);
    const res = await fetch(`/api/admin/collections/${activeKey}/${id}`, { method: "DELETE" });
    if (!res.ok) {
      const data = (await res.json().catch(() => null)) as { error?: { message?: string } } | null;
      setError(data?.error?.message ?? "Delete failed.");
      return;
    }
    setFeedback("Record deleted.");
    await reload();
  }

  function startEdit(item: Record<string, unknown>) {
    const id = String(item._id ?? "");
    const copy = { ...item };
    delete copy._id;
    delete copy.createdAt;
    delete copy.updatedAt;
    delete copy.__v;
    setEditingId(id);
    setJsonInput(JSON.stringify(copy, null, 2));
  }

  const totalPages = Math.max(1, Math.ceil(total / 20));

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {tabs.map((t) => (
            <button
              key={t.key}
              type="button"
              onClick={() => switchTab(t.key)}
              className={`rounded-lg px-3.5 py-2 text-sm font-semibold transition ${
                activeKey === t.key ? "bg-indigo-600 text-white" : "bg-white/10 text-slate-300 hover:bg-white/15"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
        {feedback && (
          <span className="rounded-lg border border-emerald-400/30 bg-emerald-500/15 px-3 py-1.5 text-xs text-emerald-200">
            {feedback}
          </span>
        )}
      </div>

      {error && (
        <div className="rounded-xl border border-rose-500/40 bg-rose-500/15 px-4 py-3 text-sm text-rose-200">
          {error}
        </div>
      )}

      <div className="flex flex-wrap items-center gap-3">
        <input
          type="search"
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setPage(1);
          }}
          placeholder={`Search ${activeTab.label.toLowerCase()}...`}
          className="h-10 flex-1 rounded-lg border border-white/15 bg-[#07090f] px-3 text-sm text-white"
        />
        <select
          value={order}
          onChange={(e) => setOrder(e.target.value as "asc" | "desc")}
          className="h-10 rounded-lg border border-white/15 bg-[#07090f] px-3 text-sm text-white"
        >
          <option value="asc">Sort: Ascending</option>
          <option value="desc">Sort: Descending</option>
        </select>
      </div>

      <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
        {(activeTab.allowCreate || editingId) && (
          <form
            onSubmit={handleSave}
            className="space-y-3 rounded-2xl border border-white/10 bg-white/[0.03] p-5"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-white">
                {editingId ? `Edit ${activeTab.label}` : `Create ${activeTab.label}`}
              </h2>
              {editingId && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingId(null);
                    setJsonInput(activeTab.sampleJson);
                  }}
                  className="text-xs text-slate-400 hover:text-white"
                >
                  Cancel
                </button>
              )}
            </div>
            <textarea
              rows={12}
              value={jsonInput}
              onChange={(e) => setJsonInput(e.target.value)}
              className="w-full rounded-xl border border-white/15 bg-[#07090f] p-3 font-mono text-xs text-slate-200"
            />
            <button
              type="submit"
              className="h-10 w-full rounded-lg bg-indigo-600 text-sm font-semibold text-white hover:bg-indigo-500"
            >
              {editingId ? "Update Record" : "Create Record"}
            </button>
          </form>
        )}

        <div className="space-y-3">
          {loading ? (
            <p className="text-sm text-slate-400">Loading {activeTab.label.toLowerCase()}...</p>
          ) : items.length === 0 ? (
            <div className="rounded-xl border border-white/10 bg-white/[0.02] p-8 text-center text-sm text-slate-400">
              No {activeTab.label.toLowerCase()} found.
            </div>
          ) : (
            items.map((item) => {
              const id = String(item._id ?? "");
              const title = String(item[activeTab.titleField] ?? id);
              const sub = activeTab.subtitleField ? String(item[activeTab.subtitleField] ?? "") : "";
              return (
                <div
                  key={id}
                  className="flex flex-col justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4 sm:flex-row sm:items-center"
                >
                  <div className="min-w-0">
                    <div className="truncate font-semibold text-white">{title}</div>
                    {sub && <div className="truncate text-xs text-slate-400">{sub}</div>}
                  </div>
                  <div className="flex shrink-0 gap-2">
                    <button
                      type="button"
                      onClick={() => startEdit(item)}
                      className="rounded-lg border border-white/15 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/10"
                    >
                      Edit
                    </button>
                    {activeTab.allowDelete && (
                      <button
                        type="button"
                        onClick={() => void handleDelete(id)}
                        className="rounded-lg border border-rose-500/30 px-3 py-1.5 text-xs font-semibold text-rose-300 hover:bg-rose-500/15"
                      >
                        Delete
                      </button>
                    )}
                  </div>
                </div>
              );
            })
          )}

          {totalPages > 1 && (
            <div className="flex items-center justify-between pt-3 text-xs text-slate-400">
              <span>
                Page {page} of {totalPages} ({total} total)
              </span>
              <div className="flex gap-2">
                <button
                  type="button"
                  disabled={page <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className="rounded border border-white/15 px-3 py-1 disabled:opacity-40"
                >
                  Previous
                </button>
                <button
                  type="button"
                  disabled={page >= totalPages}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  className="rounded border border-white/15 px-3 py-1 disabled:opacity-40"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
