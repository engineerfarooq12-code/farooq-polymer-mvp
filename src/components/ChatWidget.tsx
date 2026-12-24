"use client";

import { usePathname } from "next/navigation";
import { useState } from "react";
import ChatInterface from "./ChatInterface";

export default function ChatWidget() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Don't float duplicate launcher when already on the full AI Assistant page
  if (pathname === "/chat") return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {open && (
        <div className="w-[calc(100vw-2.5rem)] max-w-[390px] animate-in fade-in slide-in-from-bottom-4 duration-200">
          <ChatInterface compact />
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="group inline-flex items-center gap-2.5 rounded-full border border-sky-300/40 bg-gradient-to-r from-sky-500 to-cyan-400 px-5 py-3 text-sm font-bold text-slate-950 shadow-[0_12px_35px_-6px_rgba(56,189,248,0.65)] transition hover:scale-105"
      >
        {open ? (
          <>
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
            Close AI
          </>
        ) : (
          <>
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-slate-950 opacity-50" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-900" />
            </span>
            Ask AI Assistant
          </>
        )}
      </button>
    </div>
  );
}
