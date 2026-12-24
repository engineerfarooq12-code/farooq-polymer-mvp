import { NextRequest, NextResponse } from "next/server";
import { buildCvSystemPrompt, FALLBACK_PROJECTS } from "@/lib/cv-data";
import {
  createSupabaseServerClient,
  getOpenRouterModel,
  isOpenRouterConfigured,
} from "@/lib/supabase";
import type { Project } from "@/lib/types";

export const dynamic = "force-dynamic";

const FALLBACK_FREE_MODELS = [
  "nvidia/nemotron-3-ultra-550b-a55b:free",
  "nvidia/nemotron-3.5-lightning:free",
  "nvidia/nemotron-3.5-super-vl:free",
  "google/gemma-4-26b-a4b-it:free",
  "google/gemma-4-31b-it:free",
  "nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free",
];

function stripThinkingTags(raw: string): string {
  return raw
    .replace(/<think>[\s\S]*?<\/think>/gi, "")
    .replace(/<reasoning>[\s\S]*?<\/reasoning>/gi, "")
    .trim();
}

export async function GET(req: NextRequest) {
  const sessionId = req.nextUrl.searchParams.get("sessionId")?.trim();
  if (!sessionId) {
    return NextResponse.json({ messages: [], persisted: false });
  }

  const supabase = createSupabaseServerClient();
  if (!supabase) {
    return NextResponse.json({ messages: [], persisted: false });
  }

  const { data, error } = await supabase
    .from("chat_messages")
    .select("id, role, content, model, created_at")
    .eq("session_id", sessionId)
    .order("created_at", { ascending: true })
    .limit(50);

  if (error) {
    return NextResponse.json({
      messages: [],
      persisted: false,
      warning: error.message,
    });
  }

  return NextResponse.json({ messages: data ?? [], persisted: true });
}

export async function DELETE(req: NextRequest) {
  const sessionId = req.nextUrl.searchParams.get("sessionId")?.trim();
  if (!sessionId) {
    return NextResponse.json({ cleared: false });
  }

  const supabase = createSupabaseServerClient();
  if (supabase) {
    await supabase.from("chat_messages").delete().eq("session_id", sessionId);
  }

  return NextResponse.json({ cleared: true });
}

export async function POST(req: NextRequest) {
  if (!isOpenRouterConfigured()) {
    return NextResponse.json(
      {
        error:
          "OpenRouter API key is not configured yet. Add OPENROUTER_API_KEY in .env.local and restart the dev server.",
      },
      { status: 503 }
    );
  }

  let body: {
    message?: string;
    sessionId?: string;
    history?: Array<{ role: "user" | "assistant"; content: string }>;
  };

  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const userMessage = String(body.message ?? "").trim();
  const sessionId = String(body.sessionId ?? "default-session").trim().slice(0, 100);

  if (!userMessage) {
    return NextResponse.json(
      { error: "Please enter a question for the AI assistant." },
      { status: 400 }
    );
  }

  // Pull live project entries from Supabase so newly added CRUD projects are immediately known to the AI
  let projects: Project[] = FALLBACK_PROJECTS;
  const supabase = createSupabaseServerClient();
  if (supabase) {
    const { data } = await supabase
      .from("projects")
      .select("*")
      .order("featured", { ascending: false });
    if (data && data.length > 0) {
      projects = data as Project[];
    }
  }

  const systemPrompt = buildCvSystemPrompt(projects);
  const primaryModel = getOpenRouterModel();
  const candidateModels = Array.from(
    new Set([primaryModel, ...FALLBACK_FREE_MODELS])
  );
  const apiKey = process.env.OPENROUTER_API_KEY!.trim();
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  // Keep recent history compact for fast free-tier responses
  const history = Array.isArray(body.history)
    ? body.history
        .filter((m) => (m.role === "user" || m.role === "assistant") && m.content)
        .slice(-10)
        .map((m) => ({ role: m.role, content: String(m.content).slice(0, 2000) }))
    : [];

  let replyText = "";
  let usedModel = primaryModel;
  let lastError = "No free OpenRouter model responded.";
  let lastStatus = 502;
  let fallbackUsed = false;

  for (let i = 0; i < candidateModels.length; i++) {
    const model = candidateModels[i];
    try {
      const response = await fetch(
        "https://openrouter.ai/api/v1/chat/completions",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${apiKey}`,
            "Content-Type": "application/json",
            "HTTP-Referer": siteUrl,
            "X-Title": "Farooq Noor Polymer Engineering Portfolio MVP",
          },
          body: JSON.stringify({
            model,
            messages: [
              { role: "system", content: systemPrompt },
              ...history,
              { role: "user", content: userMessage },
            ],
            temperature: 0.4,
            max_tokens: 700,
          }),
        }
      );

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        lastStatus = response.status;
        lastError =
          data?.error?.metadata?.raw ||
          data?.error?.message ||
          `OpenRouter returned status ${response.status} for ${model}.`;

        // Fail fast only on invalid API key (401/403); otherwise try next free model
        if (response.status === 401 || response.status === 403) {
          return NextResponse.json({ error: lastError }, { status: response.status });
        }
        continue;
      }

      const rawContent = data?.choices?.[0]?.message?.content;
      if (typeof rawContent === "string") {
        replyText = stripThinkingTags(rawContent);
      } else if (Array.isArray(rawContent)) {
        replyText = stripThinkingTags(
          rawContent
            .map((part) => (typeof part?.text === "string" ? part.text : ""))
            .join("\n")
        );
      }

      if (replyText) {
        usedModel =
          typeof data?.model === "string" && data.model.length > 0
            ? data.model
            : model;
        fallbackUsed = i > 0;
        break;
      }
    } catch (err) {
      lastError =
        err instanceof Error
          ? `Failed to reach OpenRouter: ${err.message}`
          : "Network error while contacting OpenRouter.";
      lastStatus = 502;
    }
  }

  if (!replyText) {
    return NextResponse.json({ error: lastError }, { status: lastStatus });
  }

  // Persist conversation to Supabase when available
  let persisted = false;
  if (supabase) {
    const { error } = await supabase.from("chat_messages").insert([
      {
        session_id: sessionId,
        role: "user",
        content: userMessage,
        model: usedModel,
      },
      {
        session_id: sessionId,
        role: "assistant",
        content: replyText,
        model: usedModel,
      },
    ]);
    persisted = !error;
  }

  return NextResponse.json({
    reply: replyText,
    model: usedModel,
    fallbackUsed,
    persisted,
  });
}
