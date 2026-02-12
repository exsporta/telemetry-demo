/**
 * Supabase client helpers for server-side usage.
 * Exposes a non-null client while still validating required env vars for real queries.
 */
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const requiredEnv = {
  url: process.env.NEXT_PUBLIC_SUPABASE_URL,
  anonKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
};

const FALLBACK_URL = "https://example.supabase.co";
const FALLBACK_ANON_KEY = "public-anon-key-placeholder";

export function isSupabaseConfigured(): boolean {
  return Boolean(requiredEnv.url && requiredEnv.anonKey);
}

function getRequiredEnv(name: "NEXT_PUBLIC_SUPABASE_URL" | "NEXT_PUBLIC_SUPABASE_ANON_KEY"): string {
  const value = process.env[name];

  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }

  return value;
}

export function getSupabaseServerClient(): SupabaseClient {
  const url = getRequiredEnv("NEXT_PUBLIC_SUPABASE_URL");
  const anonKey = getRequiredEnv("NEXT_PUBLIC_SUPABASE_ANON_KEY");

  return createClient(url, anonKey);
}

// Non-null export for compatibility with existing imports.
// Uses fallback values to avoid import-time crashes in environments without Supabase config.
export const supabase: SupabaseClient = createClient(
  requiredEnv.url ?? FALLBACK_URL,
  requiredEnv.anonKey ?? FALLBACK_ANON_KEY
);
