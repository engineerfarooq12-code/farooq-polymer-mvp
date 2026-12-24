import { NextRequest } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { getSupabasePublicKey, getSupabaseUrl } from "./supabase";

export async function verifyAdminRequest(req: NextRequest): Promise<{
  authorized: boolean;
  email?: string;
  error?: string;
}> {
  const url = getSupabaseUrl();
  const publicKey = getSupabasePublicKey();

  if (!url || !publicKey) {
    return {
      authorized: false,
      error: "Supabase is not configured in .env.local yet.",
    };
  }

  const authHeader = req.headers.get("authorization");
  if (!authHeader?.startsWith("Bearer ")) {
    return {
      authorized: false,
      error: "Missing admin authorization token. Please sign in again.",
    };
  }

  const token = authHeader.slice("Bearer ".length).trim();
  if (!token) {
    return { authorized: false, error: "Empty authorization token." };
  }

  const client = createClient(url, publicKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  const { data, error } = await client.auth.getUser(token);
  if (error || !data?.user) {
    return {
      authorized: false,
      error: "Invalid or expired session. Please sign in again.",
    };
  }

  return { authorized: true, email: data.user.email ?? undefined };
}
