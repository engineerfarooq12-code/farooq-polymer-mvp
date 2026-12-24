import Image from "next/image";
import { PROFILE } from "@/lib/cv-data";

export default function SpotlightPortrait() {
  return (
    <div className="relative mx-auto flex h-[340px] w-[300px] items-center justify-center sm:h-[400px] sm:w-[350px]">
      {/* Overhead stage spotlight cone */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-80 w-72 -translate-x-1/2 rounded-full bg-gradient-to-b from-sky-300/35 via-sky-500/15 to-transparent blur-3xl"
      />

      {/* Ambient radial halo behind portrait */}
      <div
        aria-hidden="true"
        className="spotlight-glow pointer-events-none absolute inset-4 rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.42)_0%,rgba(14,165,233,0.18)_42%,rgba(225,29,72,0.10)_68%,transparent_80%)] blur-2xl"
      />

      {/* Subtle rotating precision engineering ring */}
      <div
        aria-hidden="true"
        className="spotlight-ring pointer-events-none absolute inset-0 rounded-[2.2rem] border border-dashed border-sky-400/25"
      />

      {/* Metallic studio portrait card with focused rim lighting */}
      <div className="relative z-10 h-[310px] w-[260px] overflow-hidden rounded-[2rem] border border-sky-300/40 bg-gradient-to-b from-white via-slate-100 to-slate-200 p-1.5 shadow-[0_0_70px_-10px_rgba(56,189,248,0.55),0_25px_55px_-15px_rgba(0,0,0,0.85)] sm:h-[365px] sm:w-[300px]">
        <div className="relative h-full w-full overflow-hidden rounded-[1.6rem] bg-slate-100">
          {/* Soft internal studio vignette + top spotlight beam */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(ellipse_at_50%_18%,rgba(255,255,255,0.22)_0%,transparent_52%,rgba(6,11,22,0.28)_100%)]"
          />
          <Image
            src={PROFILE.photo}
            alt={`${PROFILE.fullName} — ${PROFILE.title}`}
            fill
            priority
            sizes="(max-width: 640px) 260px, 300px"
            className="object-cover object-top"
          />
          {/* Subtle bottom executive nameplate overlay */}
          <div className="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-[#060b16]/92 via-[#060b16]/55 to-transparent px-4 pb-3 pt-10">
            <p className="text-xs font-bold tracking-wide text-white">
              {PROFILE.shortName}
            </p>
            <p className="text-[11px] font-medium text-sky-300">
              B.E. Polymer Engineering · PEC
            </p>
          </div>
        </div>
      </div>

      {/* Floating top-right credential badge */}
      <div className="absolute -right-2 top-6 z-20 rounded-xl border border-emerald-400/35 bg-[#091426]/90 px-3 py-1.5 shadow-lg shadow-black/40 backdrop-blur-md">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-[11px] font-semibold text-emerald-200">
            R&amp;D Active · 2026
          </span>
        </div>
      </div>

      {/* Floating bottom-left expertise badge */}
      <div className="absolute -left-2 bottom-10 z-20 rounded-xl border border-sky-400/30 bg-[#091426]/90 px-3 py-1.5 shadow-lg shadow-black/40 backdrop-blur-md">
        <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
          Specialization
        </p>
        <p className="text-[11px] font-semibold text-sky-200">
          Blown Film &amp; PVC
        </p>
      </div>
    </div>
  );
}
