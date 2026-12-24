"use client";

import { useEffect, useRef, useState } from "react";
import type { ChatMessage } from "@/lib/types";

const SUGGESTED_PROMPTS = [
  "Summarize Farooq's PVC & LDPE formulation experience",
  "What quality testing lab methods can he perform?",
  "Tell me about his China machinery procurement visits",
  "Explain his B.E. thesis on biodegradable film",
];

function renderFormattedText(content: string) {
  const lines = content.split("\n");
  return lines.map((line, idx) => {
    const trimmed = line.trim();
    const isBullet = trimmed.startsWith("- ") || trimmed.startsWith("* ");
    const cleanLine = isBullet ? trimmed.slice(2) : line;

    // Safely render **bold** spans without raw HTML
    const parts = cleanLine.split(/(\*\*[^*]+\*\*)/g).map((part, i) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return (
          <strong key={i} className="font-semibold text-white">
            {part.slice(2, -2)}
          </strong>
        );
      }
      return <span key={i}>{part}</span>;
    });

    if (!trimmed) {
      return <div key={idx} className="h-2" />;
    }

    if (isBullet) {
      return (
        <div key={idx} className="flex gap-2 pl-1">
          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
          <p className="leading-relaxed">{parts}</p>
        </div>
      );
    }

    return (
      <p key={idx} className="leading-relaxed">
        {parts}
      </p>
    );
  });
}

function getOrCreateSessionId(): string {
  if (typeof window === "undefined") return "default-session";
  const key = "farooq_ai_session_id";
  let existing = window.localStorage.getItem(key);
  if (!existing) {
    existing = `fn_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
    window.localStorage.setItem(key, existing);
  }
  return existing;
}

export default function ChatInterface({ compact = false }: { compact?: boolean }) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [loadingHistory, setLoadingHistory] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [modelName, setModelName] = useState("nvidia/nemotron-3-ultra-550b-a55b:free");
  const [persisted, setPersisted] = useState<boolean | null>(null);
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);
  const [sessionId, setSessionId] = useState("default-session");
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const id = getOrCreateSessionId();

    fetch(`/api/chat?sessionId=${encodeURIComponent(id)}`)
      .then((res) => res.json())
      .then((data) => {
        setSessionId(id);
        if (Array.isArray(data.messages) && data.messages.length > 0) {
          setMessages(data.messages);
          const lastModel = data.messages.findLast?.((m: ChatMessage) => m.model)?.model;
          if (lastModel) setModelName(lastModel);
        }
        setPersisted(Boolean(data.persisted));
      })
      .catch(() => {
        setSessionId(id);
        setPersisted(false);
      })
      .finally(() => setLoadingHistory(false));

    fetch("/api/health")
      .then((res) => res.json())
      .then((data) => {
        if (data?.openrouter?.model) setModelName(data.openrouter.model);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  async function sendMessage(textOverride?: string) {
    const text = (textOverride ?? input).trim();
    if (!text || loading) return;

    setError(null);
    const optimisticHistory: ChatMessage[] = [
      ...messages,
      { role: "user", content: text },
    ];
    setMessages(optimisticHistory);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: text,
          sessionId,
          history: messages.slice(-10).map((m) => ({ role: m.role, content: m.content })),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data?.error || "Unable to get an AI response right now.");
        setMessages(messages);
        return;
      }

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: data.reply,
          model: data.model || modelName,
        },
      ]);
      if (data.model) setModelName(data.model);
      setPersisted(Boolean(data.persisted));
    } catch {
      setError("Network error while reaching the AI API route.");
      setMessages(messages);
    } finally {
      setLoading(false);
    }
  }

  async function clearChat() {
    await fetch(`/api/chat?sessionId=${encodeURIComponent(sessionId)}`, {
      method: "DELETE",
    }).catch(() => {});
    const newId = `fn_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
    if (typeof window !== "undefined") {
      window.localStorage.setItem("farooq_ai_session_id", newId);
    }
    setSessionId(newId);
    setMessages([]);
    setError(null);
  }

  async function copyMessage(text: string, idx: number) {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedIdx(idx);
      setTimeout(() => setCopiedIdx(null), 1500);
    } catch {
      // Clipboard blocked in some contexts
    }
  }

  return (
    <div
      className={`glass-panel flex flex-col overflow-hidden rounded-2xl shadow-2xl shadow-black/40 ${
        compact ? "h-[460px]" : "h-[620px]"
      }`}
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800/80 bg-slate-900/70 px-4 py-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-sky-400 to-blue-600 text-xs font-extrabold text-slate-950 shadow-md shadow-sky-500/20">
            AI
            <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-slate-900 bg-emerald-400" />
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-bold text-slate-100">
              Farooq Noor AI Assistant
            </p>
            <p className="truncate font-mono text-[10px] text-sky-300">
              {modelName}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {persisted !== null && !compact && (
            <span
              className={`hidden rounded-full px-2.5 py-0.5 text-[10px] font-medium sm:inline-flex ${
                persisted
                  ? "bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-500/30"
                  : "bg-slate-700/60 text-slate-300"
              }`}
            >
              {persisted ? "DB Persisted" : "Live Session"}
            </span>
          )}
          <button
            type="button"
            onClick={clearChat}
            className="rounded-lg border border-slate-700/80 bg-slate-800/70 px-2.5 py-1 text-[11px] font-medium text-slate-300 transition hover:border-sky-400/50 hover:text-white"
          >
            New Chat
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 space-y-4 overflow-y-auto px-4 py-4">
        {loadingHistory ? (
          <p className="py-8 text-center text-xs text-slate-400">
            Loading conversation history…
          </p>
        ) : messages.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center text-center">
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-500/15 text-sky-300 ring-1 ring-sky-400/30">
              <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
              </svg>
            </div>
            <h3 className="text-sm font-bold text-slate-100">
              Ask anything about Muhammad Farooq Noor
            </h3>
            <p className="mt-1 max-w-sm text-xs text-slate-400">
              Powered by OpenRouter (NVIDIA Nemotron 3 Ultra free) grounded in
              verified CV data and live database projects.
            </p>
            <div className="mt-4 grid w-full max-w-lg gap-2 sm:grid-cols-2">
              {SUGGESTED_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => sendMessage(prompt)}
                  className="rounded-xl border border-slate-700/80 bg-slate-900/70 px-3 py-2 text-left text-xs text-slate-300 transition hover:border-sky-400/50 hover:bg-sky-500/10 hover:text-white"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        ) : (
          messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex ${
                msg.role === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`group relative max-w-[88%] rounded-2xl px-4 py-3 text-sm ${
                  msg.role === "user"
                    ? "bg-gradient-to-br from-sky-500 to-blue-600 text-white shadow-lg shadow-sky-900/40"
                    : "border border-slate-700/70 bg-slate-900/85 text-slate-200"
                }`}
              >
                <div className="space-y-1">
                  {renderFormattedText(msg.content)}
                </div>
                {msg.role === "assistant" && (
                  <div className="mt-2 flex items-center justify-between gap-3 border-t border-slate-800/80 pt-1.5 text-[10px] text-slate-500">
                    <span className="truncate font-mono">
                      {msg.model || modelName}
                    </span>
                    <button
                      type="button"
                      onClick={() => copyMessage(msg.content, idx)}
                      className="text-slate-400 hover:text-sky-300 transition"
                    >
                      {copiedIdx === idx ? "Copied" : "Copy"}
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))
        )}

        {loading && (
          <div className="flex justify-start">
            <div className="flex items-center gap-2 rounded-2xl border border-slate-700/70 bg-slate-900/85 px-4 py-3 text-xs text-slate-300">
              <span className="h-2 w-2 rounded-full bg-sky-400 animate-bounce" />
              <span className="h-2 w-2 rounded-full bg-sky-400 animate-bounce [animation-delay:120ms]" />
              <span className="h-2 w-2 rounded-full bg-sky-400 animate-bounce [animation-delay:240ms]" />
              <span className="ml-1 text-slate-400">Thinking via OpenRouter…</span>
            </div>
          </div>
        )}

        {error && (
          <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-2.5 text-xs text-rose-200">
            {error}
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          sendMessage();
        }}
        className="border-t border-slate-800/80 bg-slate-900/75 p-3"
      >
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about Farooq's experience, lab tests, or projects…"
            className="flex-1 rounded-xl border border-slate-700/80 bg-[#070d1a] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-500/20"
            disabled={loading}
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="inline-flex h-[42px] shrink-0 items-center justify-center rounded-xl bg-gradient-to-r from-sky-500 to-cyan-400 px-4 text-sm font-bold text-slate-950 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-45"
          >
            Send
          </button>
        </div>
      </form>
    </div>
  );
}
