import { createClient, type SupabaseClient } from "@supabase/supabase-js";

function isRealValue(value?: string): value is string {
  if (!value) return false;
  const trimmed = value.trim();
  if (!trimmed) return false;
  if (
    trimmed.includes("your_supabase") ||
    trimmed.includes("YOUR_PROJECT_ID") ||
    trimmed.includes("your_key_here")
  ) {
    return false;
  }
  return true;
}

export function getSupabaseUrl(): string | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  return isRealValue(url) ? url.trim() : null;
}

// Supports both modern Publishable key and classic Anon key naming
export function getSupabasePublicKey(): string | null {
  const key =
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  return isRealValue(key) ? key.trim() : null;
}

// Supports both modern Secret key and classic Service Role key naming
export function getSupabaseAdminKey(): string | null {
  const key =
    process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;
  return isRealValue(key) ? key.trim() : null;
}

export function isSupabaseConfigured(): boolean {
  return Boolean(getSupabaseUrl() && getSupabasePublicKey());
}

export function isOpenRouterConfigured(): boolean {
  const key = process.env.OPENROUTER_API_KEY;
  return isRealValue(key) && !key!.includes("your_openrouter");
}

export function getOpenRouterModel(): string {
  const model = process.env.OPENROUTER_MODEL?.trim();
  return model && model.length > 0
    ? model
    : "nvidia/nemotron-3-ultra-550b-a55b:free";
}

export function createSupabaseServerClient(): SupabaseClient | null {
  const url = getSupabaseUrl();
  const key = getSupabaseAdminKey() || getSupabasePublicKey();
  if (!url || !key) return null;

  return createClient(url, key, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}

export function createSupabaseBrowserClient(): SupabaseClient | null {
  const url = getSupabaseUrl();
  const key = getSupabasePublicKey();
  if (!url || !key) return null;

  return createClient(url, key);
}
