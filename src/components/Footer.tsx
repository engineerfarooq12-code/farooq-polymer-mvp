import Link from "next/link";
import { PROFILE } from "@/lib/cv-data";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-800/80 bg-[#050912]/90">
      <div className="mx-auto grid w-full max-w-[1440px] gap-8 px-4 py-10 sm:px-6 lg:px-10 md:grid-cols-3">
        <div>
          <p className="text-base font-bold text-slate-100">{PROFILE.fullName}</p>
          <p className="mt-1 text-sm text-sky-300">{PROFILE.title}</p>
          <p className="mt-3 text-xs leading-relaxed text-slate-400">
            Interactive full-stack MVP built with Next.js, Tailwind CSS, Supabase
            PostgreSQL, and OpenRouter AI (NVIDIA Nemotron 3 Ultra).
          </p>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Navigation
          </p>
          <ul className="mt-3 grid grid-cols-2 gap-2 text-sm text-slate-300">
            <li><Link href="/" className="hover:text-sky-300 transition">Home</Link></li>
            <li><Link href="/experience" className="hover:text-sky-300 transition">Experience</Link></li>
            <li><Link href="/projects" className="hover:text-sky-300 transition">Projects</Link></li>
            <li><Link href="/chat" className="hover:text-sky-300 transition">AI Assistant</Link></li>
            <li><Link href="/contact" className="hover:text-sky-300 transition">Contact</Link></li>
            <li><Link href="/admin" className="hover:text-sky-300 transition">Admin</Link></li>
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Direct Contact
          </p>
          <div className="mt-3 space-y-1.5 text-sm text-slate-300">
            <p>{PROFILE.location}</p>
            <p>
              <a
                href={`mailto:${PROFILE.email}`}
                className="text-sky-300 hover:underline"
              >
                {PROFILE.email}
              </a>
            </p>
            <p className="font-mono text-xs text-slate-400">{PROFILE.phone}</p>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-800/70 py-4 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} {PROFILE.fullName} · Polymer Engineering Portfolio &amp; AI Career Hub
      </div>
    </footer>
  );
}
