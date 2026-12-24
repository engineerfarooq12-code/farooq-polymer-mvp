"use client";

import { useEffect, useMemo, useState } from "react";
import { FALLBACK_PROJECTS } from "@/lib/cv-data";
import type { Project, ProjectCategory } from "@/lib/types";

const CATEGORIES: Array<"All" | ProjectCategory> = [
  "All",
  "Formulation",
  "R&D",
  "Thesis",
  "CAD",
  "Procurement",
  "Internship",
];

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>(FALLBACK_PROJECTS);
  const [category, setCategory] = useState<"All" | ProjectCategory>("All");
  const [search, setSearch] = useState("");
  const [source, setSource] = useState<"supabase" | "fallback">("fallback");
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<Project | null>(null);

  useEffect(() => {
    fetch("/api/projects")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data.projects)) {
          setProjects(data.projects);
        }
        if (data.source === "supabase") setSource("supabase");
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return projects.filter((p) => {
      const catOk = category === "All" || p.category === category;
      if (!catOk) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.details.toLowerCase().includes(q) ||
        (p.tags || []).some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [projects, category, search]);

  return (
    <div className="mx-auto w-full max-w-[1440px] px-4 py-12 sm:px-6 lg:px-10">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <p className="font-mono text-xs uppercase tracking-widest text-sky-400">
              Engineering Portfolio
            </p>
            <span
              className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                source === "supabase"
                  ? "bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-500/30"
                  : "bg-slate-800 text-slate-400"
              }`}
            >
              {source === "supabase" ? "Live Supabase DB" : "Verified CV Seed"}
            </span>
          </div>
          <h1 className="mt-2 text-3xl font-extrabold text-white sm:text-4xl">
            Projects, Formulations &amp; Achievements
          </h1>
          <p className="mt-2 text-sm text-slate-300">
            Dynamically served from PostgreSQL and editable via the authenticated
            Admin Dashboard.
          </p>
        </div>

        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search PVC, AutoCAD, China…"
          className="w-full rounded-xl border border-slate-700/80 bg-slate-900/80 px-4 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-sky-400 focus:outline-none sm:w-64"
        />
      </div>

      {/* Category Filters */}
      <div className="mt-7 flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
              category === cat
                ? "bg-sky-500 text-slate-950 shadow-md shadow-sky-500/25"
                : "border border-slate-700/80 bg-slate-900/70 text-slate-300 hover:border-sky-400/50 hover:text-white"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Cards Grid */}
      {loading ? (
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {[1, 2, 3, 4].map((n) => (
            <div
              key={n}
              className="glass-panel h-48 animate-pulse rounded-2xl p-6"
            />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="glass-panel mt-10 rounded-2xl p-10 text-center">
          <p className="text-sm font-semibold text-slate-200">
            No matching projects found.
          </p>
          <p className="mt-1 text-xs text-slate-400">
            Try clearing your search or choosing &ldquo;All&rdquo; categories.
          </p>
        </div>
      ) : (
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {filtered.map((project) => (
            <article
              key={project.id}
              onClick={() => setSelected(project)}
              className="glass-panel flex cursor-pointer flex-col rounded-2xl p-6 transition hover:-translate-y-0.5 hover:border-sky-400/50"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-sky-500/15 px-3 py-1 text-xs font-semibold text-sky-300 ring-1 ring-sky-400/25">
                    {project.category}
                  </span>
                  {project.featured && (
                    <span className="rounded-full bg-amber-500/15 px-2.5 py-0.5 text-[10px] font-semibold text-amber-300">
                      Featured
                    </span>
                  )}
                </div>
                <span className="font-mono text-xs text-slate-400">
                  {project.year}
                </span>
              </div>

              <h2 className="mt-4 text-lg font-bold text-white">
                {project.title}
              </h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-300">
                {project.summary}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {(project.tags || []).map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md bg-slate-800/80 px-2.5 py-0.5 text-[11px] text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <p className="mt-4 text-xs font-semibold text-sky-300">
                Read technical details →
              </p>
            </article>
          ))}
        </div>
      )}

      {/* Detail Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setSelected(null)}
        >
          <div
            className="glass-panel max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="rounded-full bg-sky-500/15 px-3 py-1 text-xs font-semibold text-sky-300">
                  {selected.category} · {selected.year}
                </span>
                <h2 className="mt-3 text-2xl font-bold text-white">
                  {selected.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1 text-sm text-slate-300 hover:text-white"
              >
                ✕
              </button>
            </div>
            <p className="mt-4 text-sm font-medium text-sky-200">
              {selected.summary}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              {selected.details}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {(selected.tags || []).map((tag) => (
                <span
                  key={tag}
                  className="rounded-md bg-slate-800 px-3 py-1 text-xs text-slate-200"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
