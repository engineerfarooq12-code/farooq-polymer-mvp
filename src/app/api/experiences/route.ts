import { NextResponse } from "next/server";
import { FALLBACK_EXPERIENCES } from "@/lib/cv-data";
import { createSupabaseServerClient } from "@/lib/supabase";

export const dynamic = "force-dynamic";

export async function GET() {
  const supabase = createSupabaseServerClient();

  if (!supabase) {
    return NextResponse.json({
      source: "fallback",
      experiences: FALLBACK_EXPERIENCES,
    });
  }

  const { data, error } = await supabase
    .from("experiences")
    .select("*")
    .order("sort_order", { ascending: true });

  if (error || !data || data.length === 0) {
    return NextResponse.json({
      source: "fallback",
      experiences: FALLBACK_EXPERIENCES,
      warning: error?.message ?? null,
    });
  }

  return NextResponse.json({ source: "supabase", experiences: data });
}
