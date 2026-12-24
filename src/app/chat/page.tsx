import ChatInterface from "@/components/ChatInterface";
import { PROFILE } from "@/lib/cv-data";

export default function ChatPage() {
  return (
    <div className="mx-auto w-full max-w-[1440px] px-4 py-12 sm:px-6 lg:px-10">
      <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-sky-400">
            OpenRouter AI Integration
          </p>
          <h1 className="mt-1 text-3xl font-extrabold text-white sm:text-4xl">
            AI Career &amp; Technical Assistant
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-300">
            Ask detailed questions about {PROFILE.fullName}&apos;s engineering
            experience, PVC/LDPE formulations, quality testing lab, or thesis.
            Conversation history persists in Supabase PostgreSQL.
          </p>
        </div>
        <div className="rounded-xl border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-2 text-xs text-emerald-200">
          <p className="font-semibold">Model: NVIDIA Nemotron 3 Ultra</p>
          <p className="font-mono text-[10px] text-emerald-300/80">
            Free tier via OpenRouter API
          </p>
        </div>
      </div>

      <ChatInterface />
    </div>
  );
}
