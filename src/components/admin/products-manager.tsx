"use client";

import { useState, useEffect, type FormEvent } from "react";

type Lifecycle = "concept" | "in-development" | "upcoming" | "beta" | "live" | "discontinued";
type PubStatus = "draft" | "published" | "archived";
type PricingModel = "free" | "one-time" | "subscription" | "custom" | "unannounced";

interface CategoryItem {
  _id: string;
  name: string;
  slug: string;
  sortOrder: number;
}

interface ProductItem {
  _id: string;
  name: string;
  slug: string;
  summary: string;
  description: string;
  categories: Array<{ _id: string; name: string } | string>;
  lifecycleStatus: Lifecycle;
  publicationStatus: PubStatus;
  features: Array<{ title: string; description: string }>;
  technologies: string[];
  media: Array<{ url: string; alt: string }>;
  pricing?: { model: PricingModel; startingPrice?: number; currency?: string; note?: string };
  productUrl?: string;
  featured: boolean;
  sortOrder: number;
  seo?: { title: string; description: string; keywords: string[]; noIndex: boolean };
}

export function ProductsManager() {
  const [tab, setTab] = useState<"products" | "categories">("products");
  const [categories, setCategories] = useState<CategoryItem[]>([]);
  const [products, setProducts] = useState<ProductItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [feedback, setFeedback] = useState<string | null>(null);

  // Category state
  const [catName, setCatName] = useState("");
  const [catOrder, setCatOrder] = useState(0);

  // Product form state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [summary, setSummary] = useState("");
  const [description, setDescription] = useState("");
  const [selectedCats, setSelectedCats] = useState<string[]>([]);
  const [lifecycleStatus, setLifecycleStatus] = useState<Lifecycle>("live");
  const [publicationStatus, setPublicationStatus] = useState<PubStatus>("published");
  const [pricingModel, setPricingModel] = useState<PricingModel>("unannounced");
  const [startingPrice, setStartingPrice] = useState("");
  const [currency, setCurrency] = useState("USD");
  const [pricingNote, setPricingNote] = useState("");
  const [productUrl, setProductUrl] = useState("");
  const [technologiesText, setTechnologiesText] = useState("");
  const [mediaUrl, setMediaUrl] = useState("");
  const [mediaAlt, setMediaAlt] = useState("");
  const [featured, setFeatured] = useState(false);
  const [sortOrder, setSortOrder] = useState(0);
  const [seoTitle, setSeoTitle] = useState("");
  const [seoDesc, setSeoDesc] = useState("");
  const [features, setFeatures] = useState<Array<{ title: string; description: string }>>([]);

  async function refreshData() {
    const [catRes, prodRes] = await Promise.all([
      fetch("/api/admin/product-categories"),
      fetch("/api/admin/products?limit=100"),
    ]);
    const catData = (await catRes.json()) as { items?: CategoryItem[] };
    const prodData = (await prodRes.json()) as { items?: ProductItem[] };
    setCategories(catData.items ?? []);
    setProducts(prodData.items ?? []);
    setLoading(false);
  }

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const [catRes, prodRes] = await Promise.all([
          fetch("/api/admin/product-categories"),
          fetch("/api/admin/products?limit=100"),
        ]);
        if (!active) return;
        const catData = (await catRes.json()) as { items?: CategoryItem[] };
        const prodData = (await prodRes.json()) as { items?: ProductItem[] };
        setCategories(catData.items ?? []);
        setProducts(prodData.items ?? []);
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
    setName("");
    setSummary("");
    setDescription("");
    setSelectedCats([]);
    setLifecycleStatus("live");
    setPublicationStatus("published");
    setPricingModel("unannounced");
    setStartingPrice("");
    setCurrency("USD");
    setPricingNote("");
    setProductUrl("");
    setTechnologiesText("");
    setMediaUrl("");
    setMediaAlt("");
    setFeatured(false);
    setSortOrder(0);
    setSeoTitle("");
    setSeoDesc("");
    setFeatures([]);
  }

  function startEdit(p: ProductItem) {
    setEditingId(p._id);
    setName(p.name);
    setSummary(p.summary);
    setDescription(p.description);
    setSelectedCats((p.categories ?? []).map((c) => (typeof c === "string" ? c : c._id)));
    setLifecycleStatus(p.lifecycleStatus);
    setPublicationStatus(p.publicationStatus);
    setPricingModel(p.pricing?.model ?? "unannounced");
    setStartingPrice(p.pricing?.startingPrice !== undefined ? String(p.pricing.startingPrice) : "");
    setCurrency(p.pricing?.currency ?? "USD");
    setPricingNote(p.pricing?.note ?? "");
    setProductUrl(p.productUrl ?? "");
    setTechnologiesText((p.technologies ?? []).join(", "));
    setMediaUrl(p.media?.[0]?.url ?? "");
    setMediaAlt(p.media?.[0]?.alt ?? "");
    setFeatured(p.featured);
    setSortOrder(p.sortOrder);
    setSeoTitle(p.seo?.title ?? "");
    setSeoDesc(p.seo?.description ?? "");
    setFeatures(p.features ?? []);
    setTab("products");
  }

  async function handleSaveCategory(e: FormEvent) {
    e.preventDefault();
    setFeedback(null);
    const res = await fetch("/api/admin/product-categories", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: catName, sortOrder: Number(catOrder) }),
    });
    if (res.ok) {
      setCatName("");
      setCatOrder(0);
      setFeedback("Product category created.");
      await refreshData();
    } else {
      const err = (await res.json().catch(() => null)) as { error?: { message?: string } } | null;
      setFeedback(err?.error?.message ?? "Failed to create category.");
    }
  }

  async function handleDeleteCategory(id: string) {
    if (!window.confirm("Delete this product category?")) return;
    const res = await fetch(`/api/admin/product-categories/${id}`, { method: "DELETE" });
    if (res.ok) {
      setFeedback("Category deleted.");
      await refreshData();
    } else {
      const err = (await res.json().catch(() => null)) as { error?: { message?: string } } | null;
      setFeedback(err?.error?.message ?? "Could not delete category.");
    }
  }

  async function handleSaveProduct(e: FormEvent) {
    e.preventDefault();
    setFeedback(null);
    const payload = {
      name,
      summary,
      description,
      categories: selectedCats,
      lifecycleStatus,
      publicationStatus,
      features: features.filter((f) => f.title.trim()),
      technologies: technologiesText
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      media: mediaUrl.trim() ? [{ url: mediaUrl.trim(), alt: mediaAlt.trim() }] : [],
      pricing: {
        model: pricingModel,
        ...(startingPrice.trim() ? { startingPrice: Number(startingPrice) } : {}),
        ...(currency.trim() ? { currency: currency.trim().toUpperCase() } : {}),
        ...(pricingNote.trim() ? { note: pricingNote.trim() } : {}),
      },
      ...(lifecycleStatus === "live" && productUrl.trim() ? { productUrl: productUrl.trim() } : {}),
      featured,
      sortOrder: Number(sortOrder),
      seo: { title: seoTitle, description: seoDesc, keywords: [], noIndex: false },
    };

    const res = await fetch(
      editingId ? `/api/admin/products/${editingId}` : "/api/admin/products",
      {
        method: editingId ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      },
    );
    if (res.ok) {
      setFeedback(editingId ? "Product updated." : "Product created.");
      resetForm();
      await refreshData();
    } else {
      const err = (await res.json().catch(() => null)) as { error?: { message?: string } } | null;
      setFeedback(err?.error?.message ?? "Failed to save product.");
    }
  }

  async function handleDeleteProduct(id: string) {
    if (!window.confirm("Delete this product permanently?")) return;
    const res = await fetch(`/api/admin/products/${id}`, { method: "DELETE" });
    if (res.ok) {
      setFeedback("Product deleted.");
      await refreshData();
    } else {
      const err = (await res.json().catch(() => null)) as { error?: { message?: string } } | null;
      setFeedback(err?.error?.message ?? "Failed to delete product.");
    }
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setTab("products")}
            className={`rounded-lg px-4 py-2 text-sm font-semibold ${
              tab === "products" ? "bg-red-600 text-white" : "bg-white/10 text-slate-300"
            }`}
          >
            Products ({products.length})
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
            <h2 className="text-lg font-bold text-white">New Product Category</h2>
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
            onSubmit={handleSaveProduct}
            className="space-y-4 rounded-2xl border border-white/10 bg-white/[0.03] p-6"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-white">
                {editingId ? "Edit Product" : "Create Product"}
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
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Product name *"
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
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Full description (min 10 chars) *"
              className="w-full rounded-lg border border-red-500/25 bg-[#050205] p-3 text-sm text-white"
            />

            <div className="grid gap-3 sm:grid-cols-3">
              <select
                value={lifecycleStatus}
                onChange={(e) => setLifecycleStatus(e.target.value as Lifecycle)}
                className="h-10 rounded-lg border border-red-500/25 bg-[#050205] px-3 text-sm text-white"
              >
                <option value="live">Live</option>
                <option value="beta">Beta</option>
                <option value="in-development">In Development</option>
                <option value="upcoming">Upcoming</option>
                <option value="concept">Concept</option>
                <option value="discontinued">Discontinued</option>
              </select>
              <select
                value={publicationStatus}
                onChange={(e) => setPublicationStatus(e.target.value as PubStatus)}
                className="h-10 rounded-lg border border-red-500/25 bg-[#050205] px-3 text-sm text-white"
              >
                <option value="published">Published</option>
                <option value="draft">Draft</option>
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
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <input
                type="url"
                value={productUrl}
                onChange={(e) => setProductUrl(e.target.value)}
                placeholder="HTTPS Product URL (for live products)"
                className="h-10 rounded-lg border border-red-500/25 bg-[#050205] px-3 text-sm text-white"
              />
              <label className="flex items-center gap-2 text-sm text-slate-300">
                <input type="checkbox" checked={featured} onChange={(e) => setFeatured(e.target.checked)} />
                Featured Highlight
              </label>
            </div>

            <div className="grid gap-3 sm:grid-cols-4">
              <select
                value={pricingModel}
                onChange={(e) => setPricingModel(e.target.value as PricingModel)}
                className="h-10 rounded-lg border border-red-500/25 bg-[#050205] px-2 text-sm text-white"
              >
                <option value="unannounced">Unannounced</option>
                <option value="free">Free</option>
                <option value="subscription">Subscription</option>
                <option value="one-time">One-time</option>
                <option value="custom">Custom</option>
              </select>
              <input
                type="number"
                min={0}
                value={startingPrice}
                onChange={(e) => setStartingPrice(e.target.value)}
                placeholder="Price"
                className="h-10 rounded-lg border border-red-500/25 bg-[#050205] px-3 text-sm text-white"
              />
              <input
                type="text"
                maxLength={3}
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                placeholder="USD"
                className="h-10 rounded-lg border border-red-500/25 bg-[#050205] px-3 text-sm text-white"
              />
              <input
                type="text"
                value={pricingNote}
                onChange={(e) => setPricingNote(e.target.value)}
                placeholder="Pricing note"
                className="h-10 rounded-lg border border-red-500/25 bg-[#050205] px-3 text-sm text-white"
              />
            </div>

            <input
              type="text"
              value={technologiesText}
              onChange={(e) => setTechnologiesText(e.target.value)}
              placeholder="Technologies (comma-separated)"
              className="h-10 w-full rounded-lg border border-red-500/25 bg-[#050205] px-3 text-sm text-white"
            />

            <div className="grid gap-3 sm:grid-cols-2">
              <input
                type="url"
                value={mediaUrl}
                onChange={(e) => setMediaUrl(e.target.value)}
                placeholder="Media URL (optional)"
                className="h-10 rounded-lg border border-red-500/25 bg-[#050205] px-3 text-sm text-white"
              />
              <input
                type="text"
                value={mediaAlt}
                onChange={(e) => setMediaAlt(e.target.value)}
                placeholder="Media alt text"
                className="h-10 rounded-lg border border-red-500/25 bg-[#050205] px-3 text-sm text-white"
              />
            </div>

            <div className="space-y-2 rounded-xl border border-white/10 p-3">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-300">
                <span>Features</span>
                <button
                  type="button"
                  onClick={() => setFeatures((f) => [...f, { title: "", description: "" }])}
                  className="text-indigo-400 hover:underline"
                >
                  + Add feature
                </button>
              </div>
              {features.map((feat, idx) => (
                <div key={idx} className="grid gap-2 sm:grid-cols-[1fr_1fr_auto]">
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
              {editingId ? "Update Product" : "Create Product"}
            </button>
          </form>

          <div className="space-y-3">
            {loading ? (
              <p className="text-sm text-slate-400">Loading products...</p>
            ) : products.length === 0 ? (
              <p className="text-sm text-slate-400">No products in MongoDB yet.</p>
            ) : (
              products.map((p) => (
                <div
                  key={p._id}
                  className="flex flex-col justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4 sm:flex-row sm:items-center"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-semibold text-white">{p.name}</span>
                      <span className="rounded bg-emerald-500/20 px-2 py-0.5 font-mono text-[0.7rem] text-emerald-300">
                        {p.lifecycleStatus}
                      </span>
                      <span className="rounded bg-white/10 px-2 py-0.5 font-mono text-[0.7rem] text-slate-300">
                        {p.publicationStatus}
                      </span>
                      <span className="font-mono text-xs text-slate-400">#{p.sortOrder}</span>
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
                      onClick={() => void handleDeleteProduct(p._id)}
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
