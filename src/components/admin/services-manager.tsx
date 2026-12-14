"use client";

import { useState, useEffect, type FormEvent } from "react";

interface CategoryItem {
  _id: string;
  name: string;
  slug: string;
  description: string;
  sortOrder: number;
  status: "active" | "inactive";
}

interface ServiceFeature {
  title: string;
  description: string;
  icon: string;
}

interface ServiceItem {
  _id: string;
  title: string;
  slug: string;
  summary: string;
  body: string;
  category: { _id: string; name: string; slug: string } | string;
  features: ServiceFeature[];
  technologies: string[];
  image?: { url: string; alt: string };
  status: "draft" | "published" | "archived";
  sortOrder: number;
  featured: boolean;
  seo?: { title: string; description: string; keywords: string[]; noIndex: boolean };
}

export function ServicesManager() {
  const [tab, setTab] = useState<"services" | "categories">("services");
  const [categories, setCategories] = useState<CategoryItem[]>([]);
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [feedback, setFeedback] = useState<string | null>(null);

  // Category form state
  const [catName, setCatName] = useState("");
  const [catDesc, setCatDesc] = useState("");
  const [catOrder, setCatOrder] = useState(0);

  // Service form state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [summary, setSummary] = useState("");
  const [body, setBody] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [status, setStatus] = useState<"draft" | "published" | "archived">("draft");
  const [sortOrder, setSortOrder] = useState(0);
  const [featured, setFeatured] = useState(false);
  const [technologiesText, setTechnologiesText] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [imageAlt, setImageAlt] = useState("");
  const [seoTitle, setSeoTitle] = useState("");
  const [seoDesc, setSeoDesc] = useState("");
  const [seoKeywords, setSeoKeywords] = useState("");
  const [seoNoIndex, setSeoNoIndex] = useState(false);
  const [features, setFeatures] = useState<ServiceFeature[]>([]);

  async function refreshData() {
    const [catRes, svcRes] = await Promise.all([
      fetch("/api/admin/service-categories"),
      fetch("/api/admin/services?limit=100"),
    ]);
    const catData = (await catRes.json()) as { items?: CategoryItem[] };
    const svcData = (await svcRes.json()) as { items?: ServiceItem[] };
    setCategories(catData.items ?? []);
    setServices(svcData.items ?? []);
    if (!categoryId && catData.items?.[0]) {
      setCategoryId(catData.items[0]._id);
    }
    setLoading(false);
  }

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const [catRes, svcRes] = await Promise.all([
          fetch("/api/admin/service-categories"),
          fetch("/api/admin/services?limit=100"),
        ]);
        if (!active) return;
        const catData = (await catRes.json()) as { items?: CategoryItem[] };
        const svcData = (await svcRes.json()) as { items?: ServiceItem[] };
        setCategories(catData.items ?? []);
        setServices(svcData.items ?? []);
        if (catData.items?.[0]) {
          setCategoryId((prev) => prev || catData.items![0]._id);
        }
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  function resetServiceForm() {
    setEditingId(null);
    setTitle("");
    setSummary("");
    setBody("");
    setStatus("draft");
    setSortOrder(0);
    setFeatured(false);
    setTechnologiesText("");
    setImageUrl("");
    setImageAlt("");
    setSeoTitle("");
    setSeoDesc("");
    setSeoKeywords("");
    setSeoNoIndex(false);
    setFeatures([]);
  }

  function startEditService(svc: ServiceItem) {
    setEditingId(svc._id);
    setTitle(svc.title);
    setSummary(svc.summary);
    setBody(svc.body);
    setCategoryId(typeof svc.category === "string" ? svc.category : svc.category?._id ?? "");
    setStatus(svc.status);
    setSortOrder(svc.sortOrder);
    setFeatured(svc.featured);
    setTechnologiesText((svc.technologies ?? []).join(", "));
    setImageUrl(svc.image?.url ?? "");
    setImageAlt(svc.image?.alt ?? "");
    setSeoTitle(svc.seo?.title ?? "");
    setSeoDesc(svc.seo?.description ?? "");
    setSeoKeywords((svc.seo?.keywords ?? []).join(", "));
    setSeoNoIndex(Boolean(svc.seo?.noIndex));
    setFeatures(svc.features ?? []);
    setTab("services");
  }

  async function handleSaveCategory(e: FormEvent) {
    e.preventDefault();
    setFeedback(null);
    const res = await fetch("/api/admin/service-categories", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: catName, description: catDesc, sortOrder: catOrder }),
    });
    if (res.ok) {
      setCatName("");
      setCatDesc("");
      setCatOrder(0);
      setFeedback("Category created.");
      await refreshData();
    } else {
      const err = (await res.json().catch(() => null)) as { error?: { message?: string } } | null;
      setFeedback(err?.error?.message ?? "Failed to create category.");
    }
  }

  async function handleDeleteCategory(id: string) {
    if (!window.confirm("Delete this service category?")) return;
    const res = await fetch(`/api/admin/service-categories/${id}`, { method: "DELETE" });
    if (res.ok) {
      setFeedback("Category deleted.");
      await refreshData();
    } else {
      const err = (await res.json().catch(() => null)) as { error?: { message?: string } } | null;
      setFeedback(err?.error?.message ?? "Could not delete category.");
    }
  }

  async function handleSaveService(e: FormEvent) {
    e.preventDefault();
    setFeedback(null);
    const payload = {
      title,
      summary,
      body,
      category: categoryId,
      status,
      sortOrder: Number(sortOrder),
      featured,
      technologies: technologiesText
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      features: features.filter((f) => f.title.trim()),
      ...(imageUrl.trim() ? { image: { url: imageUrl.trim(), alt: imageAlt.trim() } } : {}),
      seo: {
        title: seoTitle,
        description: seoDesc,
        keywords: seoKeywords
          .split(",")
          .map((k) => k.trim())
          .filter(Boolean),
        noIndex: seoNoIndex,
      },
    };

    const res = await fetch(
      editingId ? `/api/admin/services/${editingId}` : "/api/admin/services",
      {
        method: editingId ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      },
    );

    if (res.ok) {
      setFeedback(editingId ? "Service updated." : "Service created.");
      resetServiceForm();
      await refreshData();
    } else {
      const err = (await res.json().catch(() => null)) as { error?: { message?: string } } | null;
      setFeedback(err?.error?.message ?? "Failed to save service.");
    }
  }

  async function handleDeleteService(id: string) {
    if (!window.confirm("Delete this service permanently?")) return;
    const res = await fetch(`/api/admin/services/${id}`, { method: "DELETE" });
    if (res.ok) {
      setFeedback("Service deleted.");
      await refreshData();
    } else {
      const err = (await res.json().catch(() => null)) as { error?: { message?: string } } | null;
      setFeedback(err?.error?.message ?? "Failed to delete service.");
    }
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setTab("services")}
            className={`rounded-lg px-4 py-2 text-sm font-semibold ${
              tab === "services" ? "bg-red-600 text-white" : "bg-white/10 text-slate-300"
            }`}
          >
            Services ({services.length})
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
            <h2 className="text-lg font-bold text-white">New Service Category</h2>
            <input
              type="text"
              required
              value={catName}
              onChange={(e) => setCatName(e.target.value)}
              placeholder="Category name"
              className="h-10 w-full rounded-lg border border-red-500/25 bg-[#050205] px-3 text-sm text-white"
            />
            <textarea
              rows={3}
              value={catDesc}
              onChange={(e) => setCatDesc(e.target.value)}
              placeholder="Description"
              className="w-full rounded-lg border border-red-500/25 bg-[#050205] p-3 text-sm text-white"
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
              <p className="text-sm text-slate-400">Loading categories...</p>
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
            onSubmit={handleSaveService}
            className="space-y-4 rounded-2xl border border-white/10 bg-white/[0.03] p-6"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-white">
                {editingId ? "Edit Service" : "Create Service"}
              </h2>
              {editingId && (
                <button
                  type="button"
                  onClick={resetServiceForm}
                  className="text-xs text-slate-400 hover:text-white"
                >
                  Cancel edit
                </button>
              )}
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Service title *"
                className="h-10 rounded-lg border border-red-500/25 bg-[#050205] px-3 text-sm text-white"
              />
              <select
                required
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                className="h-10 rounded-lg border border-red-500/25 bg-[#050205] px-3 text-sm text-white"
              >
                <option value="">Select category...</option>
                {categories.map((c) => (
                  <option key={c._id} value={c._id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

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
              rows={4}
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="Full service body (min 10 chars) *"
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
              <input
                type="number"
                min={0}
                value={sortOrder}
                onChange={(e) => setSortOrder(Number(e.target.value))}
                placeholder="Sort order"
                className="h-10 rounded-lg border border-red-500/25 bg-[#050205] px-3 text-sm text-white"
              />
              <label className="flex items-center gap-2 text-sm text-slate-300">
                <input
                  type="checkbox"
                  checked={featured}
                  onChange={(e) => setFeatured(e.target.checked)}
                />
                Featured
              </label>
            </div>

            <input
              type="text"
              value={technologiesText}
              onChange={(e) => setTechnologiesText(e.target.value)}
              placeholder="Technologies (comma-separated, e.g. Next.js, TypeScript, Zod)"
              className="h-10 w-full rounded-lg border border-red-500/25 bg-[#050205] px-3 text-sm text-white"
            />

            <div className="grid gap-3 sm:grid-cols-2">
              <input
                type="url"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                placeholder="Image URL (optional)"
                className="h-10 rounded-lg border border-red-500/25 bg-[#050205] px-3 text-sm text-white"
              />
              <input
                type="text"
                value={imageAlt}
                onChange={(e) => setImageAlt(e.target.value)}
                placeholder="Image alt text"
                className="h-10 rounded-lg border border-red-500/25 bg-[#050205] px-3 text-sm text-white"
              />
            </div>

            <div className="space-y-2 rounded-xl border border-white/10 p-3">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-300">
                <span>Features &amp; Icons</span>
                <button
                  type="button"
                  onClick={() =>
                    setFeatures((f) => [...f, { title: "", description: "", icon: "code" }])
                  }
                  className="text-indigo-400 hover:underline"
                >
                  + Add feature
                </button>
              </div>
              {features.map((feat, idx) => (
                <div key={idx} className="grid gap-2 sm:grid-cols-[1fr_1fr_90px_auto]">
                  <input
                    type="text"
                    value={feat.title}
                    onChange={(e) =>
                      setFeatures((prev) =>
                        prev.map((item, i) => (i === idx ? { ...item, title: e.target.value } : item)),
                      )
                    }
                    placeholder="Title"
                    className="h-9 rounded border border-red-500/25 bg-[#050205] px-2 text-xs text-white"
                  />
                  <input
                    type="text"
                    value={feat.description}
                    onChange={(e) =>
                      setFeatures((prev) =>
                        prev.map((item, i) =>
                          i === idx ? { ...item, description: e.target.value } : item,
                        ),
                      )
                    }
                    placeholder="Description"
                    className="h-9 rounded border border-red-500/25 bg-[#050205] px-2 text-xs text-white"
                  />
                  <input
                    type="text"
                    value={feat.icon}
                    onChange={(e) =>
                      setFeatures((prev) =>
                        prev.map((item, i) => (i === idx ? { ...item, icon: e.target.value } : item)),
                      )
                    }
                    placeholder="Icon"
                    className="h-9 rounded border border-red-500/25 bg-[#050205] px-2 text-xs text-white"
                  />
                  <button
                    type="button"
                    onClick={() => setFeatures((prev) => prev.filter((_, i) => i !== idx))}
                    className="px-2 text-xs text-rose-400"
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>

            <div className="space-y-2 rounded-xl border border-white/10 p-3">
              <div className="text-xs font-semibold text-slate-300">SEO Metadata</div>
              <input
                type="text"
                value={seoTitle}
                onChange={(e) => setSeoTitle(e.target.value)}
                placeholder="SEO Title"
                className="h-9 w-full rounded border border-red-500/25 bg-[#050205] px-2.5 text-xs text-white"
              />
              <input
                type="text"
                value={seoDesc}
                onChange={(e) => setSeoDesc(e.target.value)}
                placeholder="SEO Description"
                className="h-9 w-full rounded border border-red-500/25 bg-[#050205] px-2.5 text-xs text-white"
              />
              <div className="flex items-center gap-3">
                <input
                  type="text"
                  value={seoKeywords}
                  onChange={(e) => setSeoKeywords(e.target.value)}
                  placeholder="Keywords (comma-separated)"
                  className="h-9 flex-1 rounded border border-red-500/25 bg-[#050205] px-2.5 text-xs text-white"
                />
                <label className="flex items-center gap-1.5 text-xs text-slate-300">
                  <input
                    type="checkbox"
                    checked={seoNoIndex}
                    onChange={(e) => setSeoNoIndex(e.target.checked)}
                  />
                  noIndex
                </label>
              </div>
            </div>

            <button
              type="submit"
              className="h-10 w-full rounded-lg bg-red-600 text-sm font-semibold text-white hover:bg-red-500"
            >
              {editingId ? "Update Service" : "Create Service"}
            </button>
          </form>

          <div className="space-y-3">
            {loading ? (
              <p className="text-sm text-slate-400">Loading services...</p>
            ) : services.length === 0 ? (
              <p className="text-sm text-slate-400">No services in MongoDB yet.</p>
            ) : (
              services.map((svc) => (
                <div
                  key={svc._id}
                  className="flex flex-col justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4 sm:flex-row sm:items-center"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-white">{svc.title}</span>
                      <span className="rounded bg-white/10 px-2 py-0.5 font-mono text-[0.7rem] text-slate-300">
                        {svc.status}
                      </span>
                      <span className="font-mono text-xs text-slate-400">#{svc.sortOrder}</span>
                    </div>
                    <p className="mt-1 text-xs text-slate-400">{svc.summary}</p>
                  </div>
                  <div className="flex shrink-0 gap-2">
                    <button
                      type="button"
                      onClick={() => startEditService(svc)}
                      className="rounded-lg border border-white/15 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/10"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleDeleteService(svc._id)}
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
