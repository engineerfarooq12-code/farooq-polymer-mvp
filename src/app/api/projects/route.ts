import { NextRequest, NextResponse } from "next/server";
import { verifyAdminRequest } from "@/lib/auth";
import { FALLBACK_PROJECTS } from "@/lib/cv-data";
import { createSupabaseServerClient } from "@/lib/supabase";
import type { ProjectCategory } from "@/lib/types";

export const dynamic = "force-dynamic";

const ALLOWED_CATEGORIES: ProjectCategory[] = [
  "Formulation",
  "R&D",
  "Thesis",
  "CAD",
  "Procurement",
  "Internship",
];

export async function GET(req: NextRequest) {
  const category = req.nextUrl.searchParams.get("category");
  const supabase = createSupabaseServerClient();

  if (!supabase) {
    const filtered =
      category && category !== "All"
        ? FALLBACK_PROJECTS.filter((p) => p.category === category)
        : FALLBACK_PROJECTS;
    return NextResponse.json({ source: "fallback", projects: filtered });
  }

  let query = supabase
    .from("projects")
    .select("*")
    .order("featured", { ascending: false })
    .order("created_at", { ascending: false });

  if (category && category !== "All") {
    query = query.eq("category", category);
  }

  const { data, error } = await query;

  if (error) {
    const filtered =
      category && category !== "All"
        ? FALLBACK_PROJECTS.filter((p) => p.category === category)
        : FALLBACK_PROJECTS;
    return NextResponse.json({
      source: "fallback",
      projects: filtered,
      warning: error.message,
    });
  }

  return NextResponse.json({
    source: "supabase",
    projects: data ?? [],
  });
}

export async function POST(req: NextRequest) {
  const auth = await verifyAdminRequest(req);
  if (!auth.authorized) {
    return NextResponse.json({ error: auth.error }, { status: 401 });
  }

  const supabase = createSupabaseServerClient();
  if (!supabase) {
    return NextResponse.json(
      { error: "Supabase database is not configured." },
      { status: 503 }
    );
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const title = String(body.title ?? "").trim();
  const category = String(body.category ?? "R&D").trim() as ProjectCategory;
  const year = String(body.year ?? "2026").trim();
  const summary = String(body.summary ?? "").trim();
  const details = String(body.details ?? "").trim();
  const featured = Boolean(body.featured ?? false);

  const rawTags = body.tags;
  const tags = Array.isArray(rawTags)
    ? rawTags.map((t) => String(t).trim()).filter(Boolean)
    : String(rawTags ?? "")
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean);

  if (title.length < 3) {
    return NextResponse.json(
      { error: "Project title must be at least 3 characters." },
      { status: 400 }
    );
  }
  if (!ALLOWED_CATEGORIES.includes(category)) {
    return NextResponse.json(
      { error: `Category must be one of: ${ALLOWED_CATEGORIES.join(", ")}` },
      { status: 400 }
    );
  }
  if (summary.length < 10) {
    return NextResponse.json(
      { error: "Summary must be at least 10 characters." },
      { status: 400 }
    );
  }

  const { data, error } = await supabase
    .from("projects")
    .insert({
      title,
      category,
      year: year || "2026",
      summary,
      details: details || summary,
      tags,
      featured,
    })
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ project: data }, { status: 201 });
}
