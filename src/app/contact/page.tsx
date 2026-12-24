"use client";

import { useState } from "react";
import { PROFILE } from "@/lib/cv-data";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, company, message }),
      });
      const data = await res.json();

      if (!res.ok) {
        setStatus({
          type: "error",
          text: data?.error || "Could not submit your inquiry.",
        });
        return;
      }

      setStatus({
        type: "success",
        text: data?.message || "Inquiry saved to the database successfully!",
      });
      setName("");
      setEmail("");
      setCompany("");
      setMessage("");
    } catch {
      setStatus({
        type: "error",
        text: "Network error while sending inquiry.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="mx-auto w-full max-w-[1440px] px-4 py-12 sm:px-6 lg:px-10">
      <div className="grid gap-10 lg:grid-cols-12">
        {/* Left info */}
        <div className="lg:col-span-5">
          <p className="font-mono text-xs uppercase tracking-widest text-sky-400">
            Get in Touch
          </p>
          <h1 className="mt-2 text-3xl font-extrabold text-white sm:text-4xl">
            Let&apos;s Discuss Engineering &amp; R&amp;D Opportunities
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-slate-300">
            Submit your inquiry using the form — every message is validated by
            the backend API and stored persistently in Supabase PostgreSQL so it
            can be tracked inside the Admin Dashboard.
          </p>

          <div className="mt-8 space-y-4">
            <div className="glass-panel rounded-2xl p-5">
              <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                Email
              </p>
              <a
                href={`mailto:${PROFILE.email}`}
                className="mt-1 block text-sm font-semibold text-sky-300 hover:underline"
              >
                {PROFILE.email}
              </a>
            </div>
            <div className="glass-panel rounded-2xl p-5">
              <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                Direct Phone
              </p>
              <p className="mt-1 font-mono text-sm font-semibold text-slate-100">
                {PROFILE.phone}
              </p>
            </div>
            <div className="glass-panel rounded-2xl p-5">
              <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                Location
              </p>
              <p className="mt-1 text-sm font-semibold text-slate-100">
                {PROFILE.location}
              </p>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="glass-panel space-y-5 rounded-3xl p-6 sm:p-8"
          >
            <h2 className="text-xl font-bold text-white">Send an Inquiry</h2>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ali Raza"
                  className="w-full rounded-xl border border-slate-700/80 bg-[#070d1a] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-500/20"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="recruiter@company.com"
                  className="w-full rounded-xl border border-slate-700/80 bg-[#070d1a] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-500/20"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                Company / Organization
              </label>
              <input
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Optional"
                className="w-full rounded-xl border border-slate-700/80 bg-[#070d1a] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-500/20"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                Message *
              </label>
              <textarea
                required
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about the role, project, or consulting requirement…"
                className="w-full rounded-xl border border-slate-700/80 bg-[#070d1a] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-500/20"
              />
            </div>

            {status && (
              <div
                className={`rounded-xl px-4 py-3 text-sm ${
                  status.type === "success"
                    ? "border border-emerald-500/40 bg-emerald-500/10 text-emerald-200"
                    : "border border-rose-500/40 bg-rose-500/10 text-rose-200"
                }`}
              >
                {status.text}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-xl bg-gradient-to-r from-sky-500 to-cyan-400 px-5 py-3 text-sm font-bold text-slate-950 shadow-lg shadow-sky-500/25 transition hover:brightness-110 disabled:opacity-50"
            >
              {submitting ? "Saving Inquiry…" : "Submit Inquiry"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
