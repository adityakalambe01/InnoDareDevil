"use client";

import { useState, useEffect, type FormEvent } from "react";

interface CategoryItem {
  _id: string;
  name: string;
  slug: string;
  sortOrder: number;
}

interface ProjectItem {
  _id: string;
  title: string;
  slug: string;
  summary: string;
  challenge: string;
  solution: string;
  results?: string;
  clientName?: string;
  clientNameApproved: boolean;
  technologies: string[];
  projectUrl?: string;
  featured: boolean;
  isSample: boolean;
  status: "draft" | "published" | "archived";
}

export function PortfolioManager() {
  const [tab, setTab] = useState<"projects" | "categories">("projects");
  const [categories, setCategories] = useState<CategoryItem[]>([]);
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [feedback, setFeedback] = useState<string | null>(null);

  const [catName, setCatName] = useState("");
  const [catOrder, setCatOrder] = useState(0);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [summary, setSummary] = useState("");
  const [challenge, setChallenge] = useState("");
  const [solution, setSolution] = useState("");
  const [results, setResults] = useState("");
  const [clientName, setClientName] = useState("");
  const [clientNameApproved, setClientNameApproved] = useState(false);
  const [technologiesText, setTechnologiesText] = useState("");
  const [projectUrl, setProjectUrl] = useState("");
  const [featured, setFeatured] = useState(false);
  const [isSample, setIsSample] = useState(true);
  const [status, setStatus] = useState<"draft" | "published" | "archived">("draft");

  async function refreshData() {
    const [catRes, projRes] = await Promise.all([
      fetch("/api/admin/project-categories"),
      fetch("/api/admin/portfolio?limit=100"),
    ]);
    const catData = (await catRes.json()) as { items?: CategoryItem[] };
    const projData = (await projRes.json()) as { items?: ProjectItem[] };
    setCategories(catData.items ?? []);
    setProjects(projData.items ?? []);
    setLoading(false);
  }

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const [catRes, projRes] = await Promise.all([
          fetch("/api/admin/project-categories"),
          fetch("/api/admin/portfolio?limit=100"),
        ]);
        if (!active) return;
        const catData = (await catRes.json()) as { items?: CategoryItem[] };
        const projData = (await projRes.json()) as { items?: ProjectItem[] };
        setCategories(catData.items ?? []);
        setProjects(projData.items ?? []);
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  function resetForm() {
    setEditingId(null);
    setTitle("");
    setSummary("");
    setChallenge("");
    setSolution("");
    setResults("");
    setClientName("");
    setClientNameApproved(false);
    setTechnologiesText("");
    setProjectUrl("");
    setFeatured(false);
    setIsSample(true);
    setStatus("draft");
  }

  function startEdit(p: ProjectItem) {
    setEditingId(p._id);
    setTitle(p.title);
    setSummary(p.summary);
    setChallenge(p.challenge);
    setSolution(p.solution);
    setResults(p.results ?? "");
    setClientName(p.clientName ?? "");
    setClientNameApproved(p.clientNameApproved);
    setTechnologiesText((p.technologies ?? []).join(", "));
    setProjectUrl(p.projectUrl ?? "");
    setFeatured(p.featured);
    setIsSample(p.isSample);
    setStatus(p.status);
    setTab("projects");
  }

  async function handleSaveCategory(e: FormEvent) {
    e.preventDefault();
    setFeedback(null);
    const res = await fetch("/api/admin/project-categories", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: catName, sortOrder: Number(catOrder) }),
    });
    if (res.ok) {
      setCatName("");
      setCatOrder(0);
      setFeedback("Project category created.");
      await refreshData();
    } else {
      const err = (await res.json().catch(() => null)) as { error?: { message?: string } } | null;
      setFeedback(err?.error?.message ?? "Failed to create category.");
    }
  }

  async function handleDeleteCategory(id: string) {
    if (!window.confirm("Delete this project category?")) return;
    const res = await fetch(`/api/admin/project-categories/${id}`, { method: "DELETE" });
    if (res.ok) {
      setFeedback("Category deleted.");
      await refreshData();
    } else {
      const err = (await res.json().catch(() => null)) as { error?: { message?: string } } | null;
      setFeedback(err?.error?.message ?? "Could not delete category.");
    }
  }

  async function handleSaveProject(e: FormEvent) {
    e.preventDefault();
    setFeedback(null);
    const payload = {
      title,
      summary,
      challenge,
      solution,
      results,
      clientNameApproved,
      ...(clientNameApproved && clientName.trim() ? { clientName: clientName.trim() } : {}),
      technologies: technologiesText
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      ...(projectUrl.trim() ? { projectUrl: projectUrl.trim() } : {}),
      featured,
      isSample,
      status,
    };

    const res = await fetch(
      editingId ? `/api/admin/portfolio/${editingId}` : "/api/admin/portfolio",
      {
        method: editingId ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      },
    );
    if (res.ok) {
      setFeedback(editingId ? "Case study updated." : "Case study created.");
      resetForm();
      await refreshData();
    } else {
      const err = (await res.json().catch(() => null)) as { error?: { message?: string } } | null;
      setFeedback(err?.error?.message ?? "Failed to save case study.");
    }
  }

  async function handleDeleteProject(id: string) {
    if (!window.confirm("Delete this case study permanently?")) return;
    const res = await fetch(`/api/admin/portfolio/${id}`, { method: "DELETE" });
    if (res.ok) {
      setFeedback("Case study deleted.");
      await refreshData();
    } else {
      const err = (await res.json().catch(() => null)) as { error?: { message?: string } } | null;
      setFeedback(err?.error?.message ?? "Failed to delete case study.");
    }
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setTab("projects")}
            className={`rounded-lg px-4 py-2 text-sm font-semibold ${
              tab === "projects" ? "bg-red-600 text-white" : "bg-white/10 text-slate-300"
            }`}
          >
            Case Studies ({projects.length})
          </button>
          <button
            type="button"
            onClick={() => setTab("categories")}
            className={`rounded-lg px-4 py-2 text-sm font-semibold ${
              tab === "categories" ? "bg-red-600 text-white" : "bg-white/10 text-slate-300"
            }`}
          >
            Categories ({categories.length})
          </button>
        </div>
        {feedback && (
          <div className="rounded-lg border border-indigo-400/40 bg-indigo-500/15 px-3.5 py-2 text-sm text-indigo-200">
            {feedback}
          </div>
        )}
      </div>

      {tab === "categories" ? (
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <form
            onSubmit={handleSaveCategory}
            className="space-y-4 rounded-2xl border border-white/10 bg-white/[0.03] p-6"
          >
            <h2 className="text-lg font-bold text-white">New Project Category</h2>
            <input
              type="text"
              required
              value={catName}
              onChange={(e) => setCatName(e.target.value)}
              placeholder="Category name"
              className="h-10 w-full rounded-lg border border-red-500/25 bg-[#050205] px-3 text-sm text-white"
            />
            <input
              type="number"
              min={0}
              value={catOrder}
              onChange={(e) => setCatOrder(Number(e.target.value))}
              placeholder="Sort order"
              className="h-10 w-full rounded-lg border border-red-500/25 bg-[#050205] px-3 text-sm text-white"
            />
            <button
              type="submit"
              className="h-10 rounded-lg bg-red-600 px-5 text-sm font-semibold text-white hover:bg-red-500"
            >
              Create Category
            </button>
          </form>

          <div className="space-y-3">
            {loading ? (
              <p className="text-sm text-slate-400">Loading...</p>
            ) : (
              categories.map((c) => (
                <div
                  key={c._id}
                  className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] p-4"
                >
                  <div>
                    <div className="font-semibold text-white">
                      {c.name} <span className="font-mono text-xs text-slate-400">#{c.sortOrder}</span>
                    </div>
                    <div className="text-xs text-slate-400">{c.slug}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => void handleDeleteCategory(c._id)}
                    className="rounded-lg border border-rose-500/30 px-3 py-1.5 text-xs font-semibold text-rose-300 hover:bg-rose-500/15"
                  >
                    Delete
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      ) : (
        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <form
            onSubmit={handleSaveProject}
            className="space-y-4 rounded-2xl border border-white/10 bg-white/[0.03] p-6"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-white">
                {editingId ? "Edit Case Study" : "Create Case Study"}
              </h2>
              {editingId && (
                <button type="button" onClick={resetForm} className="text-xs text-slate-400 hover:text-white">
                  Cancel edit
                </button>
              )}
            </div>

            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Project title *"
              className="h-10 w-full rounded-lg border border-red-500/25 bg-[#050205] px-3 text-sm text-white"
            />
            <textarea
              required
              rows={2}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="Summary (min 10 chars) *"
              className="w-full rounded-lg border border-red-500/25 bg-[#050205] p-3 text-sm text-white"
            />
            <textarea
              required
              rows={3}
              value={challenge}
              onChange={(e) => setChallenge(e.target.value)}
              placeholder="Challenge (min 10 chars) *"
              className="w-full rounded-lg border border-red-500/25 bg-[#050205] p-3 text-sm text-white"
            />
            <textarea
              required
              rows={3}
              value={solution}
              onChange={(e) => setSolution(e.target.value)}
              placeholder="Solution (min 10 chars) *"
              className="w-full rounded-lg border border-red-500/25 bg-[#050205] p-3 text-sm text-white"
            />
            <textarea
              rows={2}
              value={results}
              onChange={(e) => setResults(e.target.value)}
              placeholder="Results (optional)"
              className="w-full rounded-lg border border-red-500/25 bg-[#050205] p-3 text-sm text-white"
            />

            <div className="grid gap-3 sm:grid-cols-3">
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as "draft" | "published" | "archived")}
                className="h-10 rounded-lg border border-red-500/25 bg-[#050205] px-3 text-sm text-white"
              >
                <option value="draft">Draft</option>
                <option value="published">Published</option>
                <option value="archived">Archived</option>
              </select>
              <label className="flex items-center gap-2 text-sm text-slate-300">
                <input type="checkbox" checked={isSample} onChange={(e) => setIsSample(e.target.checked)} />
                Sample Blueprint
              </label>
              <label className="flex items-center gap-2 text-sm text-slate-300">
                <input type="checkbox" checked={featured} onChange={(e) => setFeatured(e.target.checked)} />
                Featured
              </label>
            </div>

            <div className="space-y-2 rounded-xl border border-white/10 p-3">
              <label className="flex items-center gap-2 text-xs font-semibold text-slate-300">
                <input
                  type="checkbox"
                  checked={clientNameApproved}
                  onChange={(e) => setClientNameApproved(e.target.checked)}
                />
                Documented client name publication approval
              </label>
              {clientNameApproved && (
                <input
                  type="text"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="Approved Client Name"
                  className="h-9 w-full rounded border border-red-500/25 bg-[#050205] px-2.5 text-xs text-white"
                />
              )}
            </div>

            <input
              type="text"
              value={technologiesText}
              onChange={(e) => setTechnologiesText(e.target.value)}
              placeholder="Technologies (comma-separated)"
              className="h-10 w-full rounded-lg border border-red-500/25 bg-[#050205] px-3 text-sm text-white"
            />
            <input
              type="url"
              value={projectUrl}
              onChange={(e) => setProjectUrl(e.target.value)}
              placeholder="HTTPS Project URL (optional)"
              className="h-10 w-full rounded-lg border border-red-500/25 bg-[#050205] px-3 text-sm text-white"
            />

            <button
              type="submit"
              className="h-10 w-full rounded-lg bg-red-600 text-sm font-semibold text-white hover:bg-red-500"
            >
              {editingId ? "Update Case Study" : "Create Case Study"}
            </button>
          </form>

          <div className="space-y-3">
            {loading ? (
              <p className="text-sm text-slate-400">Loading case studies...</p>
            ) : projects.length === 0 ? (
              <p className="text-sm text-slate-400">No case studies in MongoDB yet.</p>
            ) : (
              projects.map((p) => (
                <div
                  key={p._id}
                  className="flex flex-col justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4 sm:flex-row sm:items-center"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-semibold text-white">{p.title}</span>
                      {p.isSample && (
                        <span className="rounded bg-amber-500/20 px-2 py-0.5 font-mono text-[0.7rem] text-amber-300">
                          Sample
                        </span>
                      )}
                      <span className="rounded bg-white/10 px-2 py-0.5 font-mono text-[0.7rem] text-slate-300">
                        {p.status}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-slate-400">{p.summary}</p>
                  </div>
                  <div className="flex shrink-0 gap-2">
                    <button
                      type="button"
                      onClick={() => startEdit(p)}
                      className="rounded-lg border border-white/15 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/10"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleDeleteProject(p._id)}
                      className="rounded-lg border border-rose-500/30 px-3 py-1.5 text-xs font-semibold text-rose-300 hover:bg-rose-500/15"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
