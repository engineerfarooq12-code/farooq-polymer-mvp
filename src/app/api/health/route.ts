import { NextResponse } from "next/server";
import {
  createSupabaseServerClient,
  getOpenRouterModel,
  isOpenRouterConfigured,
  isSupabaseConfigured,
} from "@/lib/supabase";

export const dynamic = "force-dynamic";

export async function GET() {
  const supabaseConfigured = isSupabaseConfigured();
  const openrouterConfigured = isOpenRouterConfigured();
  let databaseReachable = false;
  let tablesReady = false;

  if (supabaseConfigured) {
    const supabase = createSupabaseServerClient();
    if (supabase) {
      const { error } = await supabase.from("projects").select("id").limit(1);
      if (!error) {
        databaseReachable = true;
        tablesReady = true;
      } else if (error.code !== "42P01") {
        databaseReachable = true;
      }
    }
  }

  return NextResponse.json({
    ok: true,
    supabase: {
      configured: supabaseConfigured,
      reachable: databaseReachable,
      tablesReady,
    },
    openrouter: {
      configured: openrouterConfigured,
      model: getOpenRouterModel(),
    },
  });
}
