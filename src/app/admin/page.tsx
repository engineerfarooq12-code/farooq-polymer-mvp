"use client";

import { useCallback, useEffect, useState } from "react";
import { createSupabaseBrowserClient } from "@/lib/supabase";
import type { Inquiry, InquiryStatus, Project, ProjectCategory } from "@/lib/types";

interface HealthState {
  supabase: { configured: boolean; reachable: boolean; tablesReady: boolean };
  openrouter: { configured: boolean; model: string };
}

const CATEGORIES: ProjectCategory[] = [
  "Formulation",
  "R&D",
  "Thesis",
  "CAD",
  "Procurement",
  "Internship",
];

const EMPTY_FORM = {
  id: "",
  title: "",
  category: "R&D" as ProjectCategory,
  year: "2026",
  summary: "",
  details: "",
  tags: "",
  featured: false,
};

export default function AdminPage() {
  const [health, setHealth] = useState<HealthState | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [token, setToken] = useState<string | null>(null);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [authError, setAuthError] = useState<string | null>(null);
  const [authBusy, setAuthBusy] = useState(false);

  const [tab, setTab] = useState<"projects" | "inquiries">("projects");
  const [projects, setProjects] = useState<Project[]>([]);
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const loadData = useCallback(async (accessToken: string) => {
    const [projRes, inqRes] = await Promise.all([
      fetch("/api/projects"),
      fetch("/api/inquiries", {
        headers: { Authorization: `Bearer ${accessToken}` },
      }),
    ]);

    const projData = await projRes.json();
    if (Array.isArray(projData.projects)) {
      setProjects(projData.projects);
    }

    if (inqRes.ok) {
      const inqData = await inqRes.json();
      if (Array.isArray(inqData.inquiries)) {
        setInquiries(inqData.inquiries);
      }
    }
  }, []);

  useEffect(() => {
    fetch("/api/health")
      .then((res) => res.json())
      .then((data) => setHealth(data))
      .catch(() => {});

    const supabase = createSupabaseBrowserClient();
    if (!supabase) return;

    supabase.auth.getSession().then(({ data }) => {
      if (data.session) {
        setToken(data.session.access_token);
        setUserEmail(data.session.user.email ?? null);
        loadData(data.session.access_token);
      }
    });
  }, [loadData]);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setAuthError(null);
    const supabase = createSupabaseBrowserClient();
    if (!supabase) {
      setAuthError(
        "Supabase URL / Publishable key not found in .env.local. Add them and restart npm run dev."
      );
      return;
    }

    setAuthBusy(true);
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    setAuthBusy(false);

    if (error || !data.session) {
      setAuthError(error?.message || "Invalid email or password.");
      return;
    }

    setToken(data.session.access_token);
    setUserEmail(data.session.user.email ?? null);
    setPassword("");
    loadData(data.session.access_token);
  }

  async function handleLogout() {
    const supabase = createSupabaseBrowserClient();
    if (supabase) await supabase.auth.signOut();
    setToken(null);
    setUserEmail(null);
    setInquiries([]);
  }

  async function handleSaveProject(e: React.FormEvent) {
    e.preventDefault();
    if (!token) return;
    setSaving(true);
    setNotice(null);

    const payload = {
      title: form.title,
      category: form.category,
      year: form.year,
      summary: form.summary,
      details: form.details || form.summary,
      tags: form.tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      featured: form.featured,
    };

    const isEditing = Boolean(form.id);
    const url = isEditing ? `/api/projects/${form.id}` : "/api/projects";
    const method = isEditing ? "PATCH" : "POST";

    try {
      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (!res.ok) {
        setNotice({ type: "error", text: data?.error || "Save failed." });
        return;
      }

      setNotice({
        type: "success",
        text: isEditing
          ? "Project updated in Supabase."
          : "New project added to Supabase.",
      });
      setForm(EMPTY_FORM);
      await loadData(token);
    } catch {
      setNotice({ type: "error", text: "Network error while saving project." });
    } finally {
      setSaving(false);
    }
  }

  async function handleDeleteProject(id: string) {
    if (!token || !confirm("Delete this project from Supabase?")) return;
    setNotice(null);
    const res = await fetch(`/api/projects/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.ok) {
      setNotice({ type: "success", text: "Project deleted." });
      await loadData(token);
    } else {
      const data = await res.json();
      setNotice({ type: "error", text: data?.error || "Delete failed." });
    }
  }

  async function handleInquiryStatus(id: string, status: InquiryStatus) {
    if (!token) return;
    const res = await fetch(`/api/inquiries/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      setInquiries((prev) =>
        prev.map((inq) => (inq.id === id ? { ...inq, status } : inq))
      );
    }
  }

  async function handleDeleteInquiry(id: string) {
    if (!token || !confirm("Delete this inquiry permanently?")) return;
    const res = await fetch(`/api/inquiries/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.ok) {
      setInquiries((prev) => prev.filter((inq) => inq.id !== id));
    }
  }

  return (
    <div className="mx-auto w-full max-w-[1440px] px-4 py-12 sm:px-6 lg:px-10">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-sky-400">
            Database &amp; Operations
          </p>
          <h1 className="mt-1 text-3xl font-extrabold text-white">
            Admin Dashboard
          </h1>
        </div>
        {token && (
          <div className="flex items-center gap-3">
            <span className="text-xs text-slate-300">{userEmail}</span>
            <button
              type="button"
              onClick={handleLogout}
              className="rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs font-semibold text-slate-200 hover:border-rose-400/50 hover:text-rose-200"
            >
              Sign Out
            </button>
          </div>
        )}
      </div>

      {/* Live System Health Cards */}
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <div className="glass-panel rounded-2xl p-4">
          <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
            Supabase Env
          </p>
          <p className="mt-1 text-sm font-bold text-white">
            {health?.supabase.configured ? "Configured" : "Pending Setup"}
          </p>
        </div>
        <div className="glass-panel rounded-2xl p-4">
          <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
            Database Tables
          </p>
          <p
            className={`mt-1 text-sm font-bold ${
              health?.supabase.tablesReady ? "text-emerald-300" : "text-amber-300"
            }`}
          >
            {health?.supabase.tablesReady ? "Connected & Ready" : "Run schema.sql"}
          </p>
        </div>
        <div className="glass-panel rounded-2xl p-4">
          <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
            OpenRouter AI
          </p>
          <p
            className={`mt-1 truncate text-sm font-bold ${
              health?.openrouter.configured ? "text-emerald-300" : "text-amber-300"
            }`}
          >
            {health?.openrouter.configured ? "Ready" : "Add API Key"}
          </p>
          {health?.openrouter.model && (
            <p className="truncate font-mono text-[10px] text-slate-400">
              {health.openrouter.model}
            </p>
          )}
        </div>
      </div>

      {/* Login Gate */}
      {!token ? (
        <div className="mx-auto mt-10 max-w-md glass-panel rounded-3xl p-7">
          <h2 className="text-xl font-bold text-white">Admin Sign In</h2>
          <p className="mt-1 text-xs leading-relaxed text-slate-400">
            Sign in with your Supabase Auth account (create one in Supabase →
            Authentication → Users → Add User).
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-300">
                Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="engineer.farooq12@gmail.com"
                className="w-full rounded-xl border border-slate-700 bg-[#070d1a] px-3.5 py-2.5 text-sm text-white focus:border-sky-400 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-300">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border border-slate-700 bg-[#070d1a] px-3.5 py-2.5 text-sm text-white focus:border-sky-400 focus:outline-none"
              />
            </div>
            {authError && (
              <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-xs text-rose-200">
                {authError}
              </div>
            )}
            <button
              type="submit"
              disabled={authBusy}
              className="w-full rounded-xl bg-gradient-to-r from-sky-500 to-cyan-400 py-2.5 text-sm font-bold text-slate-950 transition hover:brightness-110 disabled:opacity-50"
            >
              {authBusy ? "Signing in…" : "Sign In to Dashboard"}
            </button>
          </form>
        </div>
      ) : (
        <div className="mt-10">
          {/* Tabs */}
          <div className="flex gap-2 border-b border-slate-800 pb-3">
            <button
              type="button"
              onClick={() => setTab("projects")}
              className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
                tab === "projects"
                  ? "bg-sky-500 text-slate-950"
                  : "bg-slate-900/70 text-slate-300 hover:text-white"
              }`}
            >
              Projects ({projects.length})
            </button>
            <button
              type="button"
              onClick={() => setTab("inquiries")}
              className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
                tab === "inquiries"
                  ? "bg-sky-500 text-slate-950"
                  : "bg-slate-900/70 text-slate-300 hover:text-white"
              }`}
            >
              Inquiries ({inquiries.length})
            </button>
          </div>

          {notice && (
            <div
              className={`mt-5 rounded-xl px-4 py-3 text-sm ${
                notice.type === "success"
                  ? "border border-emerald-500/40 bg-emerald-500/10 text-emerald-200"
                  : "border border-rose-500/40 bg-rose-500/10 text-rose-200"
              }`}
            >
              {notice.text}
            </div>
          )}

          {tab === "projects" ? (
            <div className="mt-6 grid gap-8 lg:grid-cols-12">
              {/* Create/Edit form */}
              <form
                onSubmit={handleSaveProject}
                className="glass-panel h-fit space-y-4 rounded-2xl p-6 lg:col-span-5"
              >
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-bold text-white">
                    {form.id ? "Edit Project" : "Add New Project"}
                  </h2>
                  {form.id && (
                    <button
                      type="button"
                      onClick={() => setForm(EMPTY_FORM)}
                      className="text-xs text-slate-400 hover:text-white"
                    >
                      Cancel Edit
                    </button>
                  )}
                </div>

                <input
                  type="text"
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="Project title"
                  className="w-full rounded-xl border border-slate-700 bg-[#070d1a] px-3.5 py-2 text-sm text-white focus:border-sky-400 focus:outline-none"
                />

                <div className="grid grid-cols-2 gap-3">
                  <select
                    value={form.category}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        category: e.target.value as ProjectCategory,
                      })
                    }
                    className="rounded-xl border border-slate-700 bg-[#070d1a] px-3 py-2 text-sm text-white focus:border-sky-400 focus:outline-none"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    value={form.year}
                    onChange={(e) => setForm({ ...form, year: e.target.value })}
                    placeholder="Year (e.g. 2026)"
                    className="rounded-xl border border-slate-700 bg-[#070d1a] px-3 py-2 text-sm text-white focus:border-sky-400 focus:outline-none"
                  />
                </div>

                <textarea
                  required
                  rows={2}
                  value={form.summary}
                  onChange={(e) => setForm({ ...form, summary: e.target.value })}
                  placeholder="Short summary (shown on cards)"
                  className="w-full rounded-xl border border-slate-700 bg-[#070d1a] px-3.5 py-2 text-sm text-white focus:border-sky-400 focus:outline-none"
                />

                <textarea
                  rows={4}
                  value={form.details}
                  onChange={(e) => setForm({ ...form, details: e.target.value })}
                  placeholder="Full technical details"
                  className="w-full rounded-xl border border-slate-700 bg-[#070d1a] px-3.5 py-2 text-sm text-white focus:border-sky-400 focus:outline-none"
                />

                <input
                  type="text"
                  value={form.tags}
                  onChange={(e) => setForm({ ...form, tags: e.target.value })}
                  placeholder="Tags (comma-separated: PVC, Extrusion, Lab)"
                  className="w-full rounded-xl border border-slate-700 bg-[#070d1a] px-3.5 py-2 text-sm text-white focus:border-sky-400 focus:outline-none"
                />

                <label className="flex items-center gap-2 text-xs text-slate-300">
                  <input
                    type="checkbox"
                    checked={form.featured}
                    onChange={(e) =>
                      setForm({ ...form, featured: e.target.checked })
                    }
                    className="rounded border-slate-600 bg-slate-900"
                  />
                  Feature on Home page
                </label>

                <button
                  type="submit"
                  disabled={saving}
                  className="w-full rounded-xl bg-gradient-to-r from-sky-500 to-cyan-400 py-2.5 text-sm font-bold text-slate-950 transition hover:brightness-110 disabled:opacity-50"
                >
                  {saving
                    ? "Saving…"
                    : form.id
                    ? "Update Project"
                    : "Create Project"}
                </button>
              </form>

              {/* List */}
              <div className="space-y-3 lg:col-span-7">
                {projects.map((project) => (
                  <div
                    key={project.id}
                    className="glass-panel flex flex-col gap-3 rounded-2xl p-5 sm:flex-row sm:items-start sm:justify-between"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-sky-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-sky-300">
                          {project.category}
                        </span>
                        <span className="font-mono text-[11px] text-slate-400">
                          {project.year}
                        </span>
                        {project.featured && (
                          <span className="rounded-full bg-amber-500/15 px-2 py-0.5 text-[10px] font-semibold text-amber-300">
                            Featured
                          </span>
                        )}
                      </div>
                      <h3 className="mt-2 text-sm font-bold text-white">
                        {project.title}
                      </h3>
                      <p className="mt-1 text-xs text-slate-400">
                        {project.summary}
                      </p>
                    </div>
                    <div className="flex shrink-0 gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setForm({
                            id: project.id,
                            title: project.title,
                            category: project.category,
                            year: project.year,
                            summary: project.summary,
                            details: project.details,
                            tags: (project.tags || []).join(", "),
                            featured: project.featured,
                          })
                        }
                        className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-sky-400"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteProject(project.id)}
                        className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-1.5 text-xs font-medium text-rose-200 hover:bg-rose-500/20"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="mt-6 space-y-4">
              {inquiries.length === 0 ? (
                <div className="glass-panel rounded-2xl p-10 text-center text-sm text-slate-400">
                  No contact inquiries submitted yet. Test the Contact page to see
                  live rows appear here.
                </div>
              ) : (
                inquiries.map((inq) => (
                  <div
                    key={inq.id}
                    className="glass-panel rounded-2xl p-5"
                  >
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <p className="text-sm font-bold text-white">
                          {inq.name}{" "}
                          {inq.company && (
                            <span className="font-normal text-slate-400">
                              · {inq.company}
                            </span>
                          )}
                        </p>
                        <a
                          href={`mailto:${inq.email}`}
                          className="text-xs text-sky-300 hover:underline"
                        >
                          {inq.email}
                        </a>
                      </div>
                      <div className="flex items-center gap-2">
                        <select
                          value={inq.status}
                          onChange={(e) =>
                            handleInquiryStatus(
                              inq.id,
                              e.target.value as InquiryStatus
                            )
                          }
                          className="rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1 text-xs text-slate-100"
                        >
                          <option value="new">New</option>
                          <option value="reviewed">Reviewed</option>
                          <option value="replied">Replied</option>
                        </select>
                        <button
                          type="button"
                          onClick={() => handleDeleteInquiry(inq.id)}
                          className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-2.5 py-1 text-xs text-rose-200 hover:bg-rose-500/20"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-slate-300">
                      {inq.message}
                    </p>
                    <p className="mt-2 font-mono text-[10px] text-slate-500">
                      {new Date(inq.created_at).toLocaleString()}
                    </p>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
