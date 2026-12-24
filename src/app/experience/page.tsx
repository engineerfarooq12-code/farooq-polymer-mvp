"use client";

import { useEffect, useState } from "react";
import { FALLBACK_EXPERIENCES, PROFILE } from "@/lib/cv-data";
import type { Experience } from "@/lib/types";

export default function ExperiencePage() {
  const [experiences, setExperiences] = useState<Experience[]>(FALLBACK_EXPERIENCES);
  const [source, setSource] = useState<"supabase" | "fallback">("fallback");

  useEffect(() => {
    fetch("/api/experiences")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data.experiences) && data.experiences.length > 0) {
          setExperiences(data.experiences);
        }
        if (data.source === "supabase") setSource("supabase");
      })
      .catch(() => {});
  }, []);

  return (
    <div className="mx-auto w-full max-w-[1440px] px-4 py-12 sm:px-6 lg:px-10">
      <div className="max-w-3xl">
        <div className="flex items-center gap-2">
          <p className="font-mono text-xs uppercase tracking-widest text-sky-400">
            Curriculum Vitae
          </p>
          <span
            className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
              source === "supabase"
                ? "bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-500/30"
                : "bg-slate-800 text-slate-400"
            }`}
          >
            {source === "supabase" ? "Live DB" : "Verified CV"}
          </span>
        </div>
        <h1 className="mt-2 text-3xl font-extrabold text-white sm:text-4xl">
          Professional Experience &amp; Technical Capabilities
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
          {PROFILE.objective}
        </p>
      </div>

      {/* Career Timeline */}
      <section className="mt-12">
        <h2 className="text-xl font-bold text-white">Work History &amp; Industrial Training</h2>
        <div className="mt-6 space-y-6 border-l-2 border-sky-500/30 pl-6">
          {experiences.map((exp) => (
            <div
              key={exp.id}
              className="glass-panel relative rounded-2xl p-6 transition hover:border-sky-400/40"
            >
              <span className="absolute -left-[33px] top-7 h-3.5 w-3.5 rounded-full border-2 border-[#060b16] bg-sky-400 shadow-[0_0_12px_rgba(56,189,248,0.8)]" />
              <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="text-lg font-bold text-white">{exp.role}</h3>
                  <p className="text-sm font-semibold text-sky-300">
                    {exp.company} · <span className="text-slate-400 font-normal">{exp.location}</span>
                  </p>
                </div>
                <span className="inline-flex w-fit rounded-full border border-slate-700 bg-slate-900/80 px-3 py-1 font-mono text-xs text-slate-200">
                  {exp.start_date} – {exp.end_date}
                </span>
              </div>
              <p className="mt-3 text-sm text-slate-300">{exp.summary}</p>
              <ul className="mt-4 space-y-2 text-sm text-slate-300">
                {exp.highlights.map((item, i) => (
                  <li key={i} className="flex gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Quality Testing Lab Matrix */}
      <section className="mt-16">
        <h2 className="text-xl font-bold text-white">Quality Testing Lab Matrix</h2>
        <p className="mt-1 text-sm text-slate-400">
          Hands-on laboratory evaluation across flexible packaging substrates.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PROFILE.labTests.map((test) => (
            <div
              key={test.name}
              className="glass-panel rounded-2xl p-5 transition hover:border-sky-400/40"
            >
              <h3 className="text-base font-bold text-white">{test.name}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                {test.detail}
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {test.substrates.map((sub) => (
                  <span
                    key={sub}
                    className="rounded-md bg-sky-500/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-sky-300"
                  >
                    {sub}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Education & Certifications */}
      <section className="mt-16 grid gap-8 lg:grid-cols-2">
        <div>
          <h2 className="text-xl font-bold text-white">Education</h2>
          <div className="mt-5 space-y-4">
            {PROFILE.education.map((edu) => (
              <div key={edu.degree} className="glass-panel rounded-2xl p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-sm font-bold text-white">{edu.degree}</h3>
                    <p className="mt-1 text-sm text-sky-300">{edu.institution}</p>
                    <p className="mt-1 text-xs text-slate-400">{edu.detail}</p>
                  </div>
                  <span className="shrink-0 font-mono text-xs text-slate-400">
                    {edu.period}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-xl font-bold text-white">Certifications &amp; Training</h2>
          <div className="mt-5 space-y-4">
            {PROFILE.certifications.map((cert) => (
              <div key={cert.title} className="glass-panel rounded-2xl p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-sm font-bold text-white">{cert.title}</h3>
                    <p className="mt-1 text-sm text-emerald-300">{cert.issuer}</p>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                      {cert.detail}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-300">
                    {cert.year}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 glass-panel rounded-2xl p-5">
            <h3 className="text-sm font-bold text-white">Technical Skills &amp; Languages</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {PROFILE.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-lg border border-slate-700/80 bg-slate-900/75 px-3 py-1 text-xs text-slate-200"
                >
                  {skill}
                </span>
              ))}
            </div>
            <p className="mt-4 text-xs text-slate-400">
              Languages:{" "}
              <span className="font-semibold text-slate-200">
                {PROFILE.languages.join(" · ")}
              </span>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
