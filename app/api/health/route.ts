import { NextResponse } from "next/server";

import { getSupabaseServerClient, isSupabaseConfigured } from "@/lib/supabase";

type HealthStatus = "ok" | "degraded";

export async function GET() {
  const timestamp = new Date().toISOString();

  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      {
        status: "degraded" as HealthStatus,
        timestamp,
        checks: {
          supabase: {
            ok: false,
            reason: "Missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY",
          },
        },
      },
      { status: 503 }
    );
  }

  try {
    const supabase = getSupabaseServerClient();
    const { error } = await supabase.from("events").select("id").limit(1);

    if (error) {
      console.error("[health] Supabase check failed", {
        code: error.code,
        message: error.message,
        details: error.details,
        hint: error.hint,
      });

      return NextResponse.json(
        {
          status: "degraded" as HealthStatus,
          timestamp,
          checks: {
            supabase: {
              ok: false,
              reason: "Database query failed",
            },
          },
        },
        { status: 503 }
      );
    }

    return NextResponse.json(
      {
        status: "ok" as HealthStatus,
        timestamp,
        checks: {
          supabase: {
            ok: true,
          },
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("[health] Unexpected error", error);

    return NextResponse.json(
      {
        status: "degraded" as HealthStatus,
        timestamp,
        checks: {
          supabase: {
            ok: false,
            reason: "Unexpected server error",
          },
        },
      },
      { status: 503 }
    );
  }
}
