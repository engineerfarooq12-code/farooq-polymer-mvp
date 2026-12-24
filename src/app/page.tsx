"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { PROFILE, FALLBACK_PROJECTS } from "@/lib/cv-data";
import type { Project } from "@/lib/types";
import SpotlightPortrait from "@/components/SpotlightPortrait";

export default function HomePage() {
  const [featured, setFeatured] = useState<Project[]>(
    FALLBACK_PROJECTS.filter((p) => p.featured).slice(0, 4)
  );
  const [dbSource, setDbSource] = useState<"supabase" | "fallback">("fallback");

  useEffect(() => {
    fetch("/api/projects")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data.projects) && data.projects.length > 0) {
          const picks = data.projects.filter((p: Project) => p.featured).slice(0, 4);
          setFeatured(picks.length > 0 ? picks : data.projects.slice(0, 4));
        }
        if (data.source === "supabase") setDbSource("supabase");
      })
      .catch(() => {});
  }, []);

  return (
    <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10">
      {/* Executive Hero Section with Portrait Spotlight */}
      <section className="relative grid items-center gap-12 py-14 md:grid-cols-12 md:py-20">
        <div className="md:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-500/10 px-3.5 py-1.5 text-xs font-semibold text-sky-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            {PROFILE.availability}
          </div>

          <h1 className="mt-5 text-4xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[3.4rem]">
            <span className="text-gradient">{PROFILE.fullName}</span>
          </h1>

          <p className="mt-3 text-base font-semibold text-sky-300 sm:text-lg">
            {PROFILE.subtitle}
          </p>

          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            {PROFILE.summary}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/chat"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-cyan-400 px-5 py-3 text-sm font-bold text-slate-950 shadow-lg shadow-sky-500/25 transition hover:scale-[1.02] hover:brightness-110"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
              </svg>
              Chat With AI Assistant
            </Link>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/75 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:border-sky-400/50 hover:text-sky-200"
            >
              Explore R&amp;D Projects
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-slate-300 transition hover:text-white"
            >
              Contact →
            </Link>
          </div>
        </div>

        <div className="md:col-span-5">
          <SpotlightPortrait />
        </div>
      </section>

      {/* Metrics Strip */}
      <section className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {PROFILE.metrics.map((metric) => (
          <div
            key={metric.label}
            className="glass-panel rounded-2xl p-5 transition hover:border-sky-400/40"
          >
            <p className="text-3xl font-extrabold tracking-tight text-white">
              {metric.value}
            </p>
            <p className="mt-1 text-sm font-semibold text-sky-300">
              {metric.label}
            </p>
            <p className="mt-0.5 text-xs text-slate-400">{metric.note}</p>
          </div>
        ))}
      </section>

      {/* Core Engineering Pillars */}
      <section className="mt-20">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-sky-400">
              Core Capabilities
            </p>
            <h2 className="mt-1 text-2xl font-bold text-white sm:text-3xl">
              End-to-End Polymer Manufacturing Expertise
            </h2>
          </div>
          <Link
            href="/experience"
            className="text-sm font-semibold text-sky-300 hover:text-sky-200"
          >
            View full experience &amp; lab matrix →
          </Link>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {PROFILE.corePillars.map((pillar, i) => (
            <div
              key={pillar.title}
              className="glass-panel group rounded-2xl p-6 transition hover:-translate-y-0.5 hover:border-sky-400/40"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-semibold text-sky-400">
                  0{i + 1}
                </span>
                <span className="h-2 w-2 rounded-full bg-sky-400/40 transition group-hover:bg-sky-400" />
              </div>
              <h3 className="mt-3 text-lg font-bold text-white">
                {pillar.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {pillar.description}
              </p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {pillar.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-slate-700/80 bg-slate-900/70 px-3 py-1 text-xs text-slate-300"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Featured R&D Projects (Live from Database) */}
      <section className="mt-20">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <p className="font-mono text-xs uppercase tracking-widest text-sky-400">
                Selected Work
              </p>
              <span
                className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                  dbSource === "supabase"
                    ? "bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-500/30"
                    : "bg-slate-800 text-slate-400"
                }`}
              >
                {dbSource === "supabase" ? "Live Supabase DB" : "Verified CV Seed"}
              </span>
            </div>
            <h2 className="mt-1 text-2xl font-bold text-white sm:text-3xl">
              Featured R&amp;D &amp; Industrial Highlights
            </h2>
          </div>
          <Link
            href="/projects"
            className="text-sm font-semibold text-sky-300 hover:text-sky-200"
          >
            View all projects →
          </Link>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {featured.map((project) => (
            <div
              key={project.id}
              className="glass-panel flex flex-col rounded-2xl p-6 transition hover:border-sky-400/40"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-sky-500/15 px-3 py-1 text-xs font-semibold text-sky-300 ring-1 ring-sky-400/25">
                  {project.category}
                </span>
                <span className="font-mono text-xs text-slate-400">
                  {project.year}
                </span>
              </div>
              <h3 className="mt-4 text-lg font-bold text-white">
                {project.title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-300">
                {project.summary}
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.tags?.slice(0, 4).map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md bg-slate-800/80 px-2.5 py-0.5 text-[11px] font-medium text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* AI Assistant CTA Banner */}
      <section className="mt-20">
        <div className="relative overflow-hidden rounded-3xl border border-sky-400/30 bg-gradient-to-br from-sky-950/80 via-[#0d1930] to-slate-950 p-8 sm:p-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-sky-400/20 blur-3xl"
          />
          <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="max-w-xl">
              <p className="font-mono text-xs uppercase tracking-widest text-sky-300">
                Powered by OpenRouter · Free AI Model
              </p>
              <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
                Interview My Career Assistant Instantly
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Ask technical questions about PVC/LDPE film formulations, blown
                film extrusion, lab test equipment, Lean Six Sigma training, or
                machinery procurement — powered by{" "}
                <strong className="text-sky-200">
                  NVIDIA Nemotron 3 Ultra (free)
                </strong>{" "}
                and grounded in live database records.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/chat"
                className="inline-flex items-center justify-center rounded-xl bg-white px-5 py-3 text-sm font-bold text-slate-950 shadow-lg transition hover:bg-sky-100"
              >
                Launch AI Chat
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-xl border border-sky-300/40 bg-sky-500/10 px-5 py-3 text-sm font-semibold text-sky-200 transition hover:bg-sky-500/20"
              >
                Send Inquiry
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
