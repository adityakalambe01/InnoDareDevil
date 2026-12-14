"use client";

import { useState, useEffect, type FormEvent } from "react";

interface CategoryItem {
  _id: string;
  name: string;
  slug: string;
  sortOrder: number;
}

interface PostItem {
  _id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  contentFormat: "markdown" | "plain-text";
  category: { _id: string; name: string } | string;
  tags: Array<{ _id: string; name: string }>;
  author?: { name?: string };
  status: "draft" | "scheduled" | "published" | "archived";
  scheduledAt?: string;
  publishedAt?: string;
  seo?: { title: string; description: string; keywords: string[]; noIndex: boolean };
}

export function BlogManager() {
  const [tab, setTab] = useState<"posts" | "categories">("posts");
  const [categories, setCategories] = useState<CategoryItem[]>([]);
  const [posts, setPosts] = useState<PostItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [feedback, setFeedback] = useState<string | null>(null);

  const [catName, setCatName] = useState("");
  const [catOrder, setCatOrder] = useState(0);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [content, setContent] = useState("");
  const [contentFormat, setContentFormat] = useState<"markdown" | "plain-text">("markdown");
  const [categoryId, setCategoryId] = useState("");
  const [tagNames, setTagNames] = useState("");
  const [status, setStatus] = useState<"draft" | "scheduled" | "published" | "archived">("draft");
  const [scheduledAt, setScheduledAt] = useState("");
  const [seoTitle, setSeoTitle] = useState("");
  const [seoDesc, setSeoDesc] = useState("");

  async function refreshData() {
    const [catRes, postRes] = await Promise.all([
      fetch("/api/admin/blog-categories"),
      fetch("/api/admin/blog?limit=100"),
    ]);
    const catData = (await catRes.json()) as { items?: CategoryItem[] };
    const postData = (await postRes.json()) as { items?: PostItem[] };
    setCategories(catData.items ?? []);
    setPosts(postData.items ?? []);
    if (!categoryId && catData.items?.[0]) setCategoryId(catData.items[0]._id);
    setLoading(false);
  }

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const [catRes, postRes] = await Promise.all([
          fetch("/api/admin/blog-categories"),
          fetch("/api/admin/blog?limit=100"),
        ]);
        if (!active) return;
        const catData = (await catRes.json()) as { items?: CategoryItem[] };
        const postData = (await postRes.json()) as { items?: PostItem[] };
        setCategories(catData.items ?? []);
        setPosts(postData.items ?? []);
        if (catData.items?.[0]) setCategoryId((prev) => prev || catData.items![0]._id);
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
    setExcerpt("");
    setContent("");
    setContentFormat("markdown");
    setTagNames("");
    setStatus("draft");
    setScheduledAt("");
    setSeoTitle("");
    setSeoDesc("");
  }

  function startEdit(p: PostItem) {
    setEditingId(p._id);
    setTitle(p.title);
    setExcerpt(p.excerpt);
    setContent(p.content);
    setContentFormat(p.contentFormat);
    setCategoryId(typeof p.category === "string" ? p.category : p.category?._id ?? "");
    setTagNames((p.tags ?? []).map((t) => t.name).join(", "));
    setStatus(p.status);
    setScheduledAt(p.scheduledAt ? new Date(p.scheduledAt).toISOString().slice(0, 16) : "");
    setSeoTitle(p.seo?.title ?? "");
    setSeoDesc(p.seo?.description ?? "");
    setTab("posts");
  }

  async function handleSaveCategory(e: FormEvent) {
    e.preventDefault();
    setFeedback(null);
    const res = await fetch("/api/admin/blog-categories", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: catName, sortOrder: Number(catOrder) }),
    });
    if (res.ok) {
      setCatName("");
      setCatOrder(0);
      setFeedback("Blog category created.");
      await refreshData();
    } else {
      const err = (await res.json().catch(() => null)) as { error?: { message?: string } } | null;
      setFeedback(err?.error?.message ?? "Failed to create category.");
    }
  }

  async function handleDeleteCategory(id: string) {
    if (!window.confirm("Delete this blog category?")) return;
    const res = await fetch(`/api/admin/blog-categories/${id}`, { method: "DELETE" });
    if (res.ok) {
      setFeedback("Category deleted.");
      await refreshData();
    } else {
      const err = (await res.json().catch(() => null)) as { error?: { message?: string } } | null;
      setFeedback(err?.error?.message ?? "Could not delete category.");
    }
  }

  async function handleSavePost(e: FormEvent) {
    e.preventDefault();
    setFeedback(null);
    const payload = {
      title,
      excerpt,
      content,
      contentFormat,
      category: categoryId,
      tagNames: tagNames
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      status,
      ...(status === "scheduled" && scheduledAt ? { scheduledAt: new Date(scheduledAt).toISOString() } : {}),
      seo: { title: seoTitle, description: seoDesc, keywords: [], noIndex: false },
    };

    const res = await fetch(editingId ? `/api/admin/blog/${editingId}` : "/api/admin/blog", {
      method: editingId ? "PATCH" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (res.ok) {
      setFeedback(editingId ? "Post updated." : "Post created.");
      resetForm();
      await refreshData();
    } else {
      const err = (await res.json().catch(() => null)) as { error?: { message?: string } } | null;
      setFeedback(err?.error?.message ?? "Failed to save post.");
    }
  }

  async function handleDeletePost(id: string) {
    if (!window.confirm("Delete this blog post permanently?")) return;
    const res = await fetch(`/api/admin/blog/${id}`, { method: "DELETE" });
    if (res.ok) {
      setFeedback("Post deleted.");
      await refreshData();
    } else {
      const err = (await res.json().catch(() => null)) as { error?: { message?: string } } | null;
      setFeedback(err?.error?.message ?? "Failed to delete post.");
    }
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setTab("posts")}
            className={`rounded-lg px-4 py-2 text-sm font-semibold ${
              tab === "posts" ? "bg-red-600 text-white" : "bg-white/10 text-slate-300"
            }`}
          >
            Posts ({posts.length})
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
            <h2 className="text-lg font-bold text-white">New Blog Category</h2>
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
            onSubmit={handleSavePost}
            className="space-y-4 rounded-2xl border border-white/10 bg-white/[0.03] p-6"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-white">
                {editingId ? "Edit Blog Post" : "Create Blog Post"}
              </h2>
              {editingId && (
                <button type="button" onClick={resetForm} className="text-xs text-slate-400 hover:text-white">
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
                placeholder="Post title *"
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
              value={excerpt}
              onChange={(e) => setExcerpt(e.target.value)}
              placeholder="Excerpt (min 10 chars) *"
              className="w-full rounded-lg border border-red-500/25 bg-[#050205] p-3 text-sm text-white"
            />
            <textarea
              required
              rows={6}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Markdown or plain-text content (min 10 chars) *"
              className="w-full rounded-lg border border-red-500/25 bg-[#050205] p-3 font-mono text-xs text-white"
            />

            <div className="grid gap-3 sm:grid-cols-3">
              <select
                value={status}
                onChange={(e) =>
                  setStatus(e.target.value as "draft" | "scheduled" | "published" | "archived")
                }
                className="h-10 rounded-lg border border-red-500/25 bg-[#050205] px-3 text-sm text-white"
              >
                <option value="draft">Draft</option>
                <option value="scheduled">Scheduled</option>
                <option value="published">Published</option>
                <option value="archived">Archived</option>
              </select>
              <select
                value={contentFormat}
                onChange={(e) => setContentFormat(e.target.value as "markdown" | "plain-text")}
                className="h-10 rounded-lg border border-red-500/25 bg-[#050205] px-3 text-sm text-white"
              >
                <option value="markdown">Markdown</option>
                <option value="plain-text">Plain Text</option>
              </select>
              <input
                type="text"
                value={tagNames}
                onChange={(e) => setTagNames(e.target.value)}
                placeholder="Tags (comma-separated)"
                className="h-10 rounded-lg border border-red-500/25 bg-[#050205] px-3 text-sm text-white"
              />
            </div>

            {status === "scheduled" && (
              <div>
                <label className="mb-1 block text-xs text-slate-300">Scheduled Publish Time *</label>
                <input
                  type="datetime-local"
                  required
                  value={scheduledAt}
                  onChange={(e) => setScheduledAt(e.target.value)}
                  className="h-10 w-full rounded-lg border border-red-500/25 bg-[#050205] px-3 text-sm text-white"
                />
              </div>
            )}

            <div className="grid gap-2 sm:grid-cols-2">
              <input
                type="text"
                value={seoTitle}
                onChange={(e) => setSeoTitle(e.target.value)}
                placeholder="SEO Title"
                className="h-9 rounded border border-red-500/25 bg-[#050205] px-2.5 text-xs text-white"
              />
              <input
                type="text"
                value={seoDesc}
                onChange={(e) => setSeoDesc(e.target.value)}
                placeholder="SEO Description"
                className="h-9 rounded border border-red-500/25 bg-[#050205] px-2.5 text-xs text-white"
              />
            </div>

            <button
              type="submit"
              className="h-10 w-full rounded-lg bg-red-600 text-sm font-semibold text-white hover:bg-red-500"
            >
              {editingId ? "Update Post" : "Create Post"}
            </button>
          </form>

          <div className="space-y-3">
            {loading ? (
              <p className="text-sm text-slate-400">Loading posts...</p>
            ) : posts.length === 0 ? (
              <p className="text-sm text-slate-400">No blog posts in MongoDB yet.</p>
            ) : (
              posts.map((p) => (
                <div
                  key={p._id}
                  className="flex flex-col justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4 sm:flex-row sm:items-center"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-semibold text-white">{p.title}</span>
                      <span className="rounded bg-white/10 px-2 py-0.5 font-mono text-[0.7rem] text-slate-300">
                        {p.status}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-slate-400">{p.excerpt}</p>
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
                      onClick={() => void handleDeletePost(p._id)}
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
