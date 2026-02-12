import { NextResponse } from "next/server";

import { supabase } from "@/lib/supabase";

type TelemetryPayload = {
  projectId: string;
  keydown: number;
  paste: number;
  focus: number;
};

function isValidCount(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value) && value >= 0;
}

export async function POST(request: Request) {
  if (!supabase) {
    return NextResponse.json(
      { error: "Supabase is not configured" },
      { status: 503 }
    );
  }

  let payload: TelemetryPayload;

  try {
    payload = (await request.json()) as TelemetryPayload;
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload" }, { status: 400 });
  }

  if (
    typeof payload?.projectId !== "string" ||
    !payload.projectId.trim() ||
    !isValidCount(payload.keydown) ||
    !isValidCount(payload.paste) ||
    !isValidCount(payload.focus)
  ) {
    return NextResponse.json({ error: "Invalid telemetry payload" }, { status: 400 });
  }

  const { error } = await supabase.from("events").insert({
    project_id: payload.projectId,
    keydown_count: payload.keydown,
    paste_count: payload.paste,
    focus_count: payload.focus,
  });

  if (error) {
    return NextResponse.json({ error: "Failed to store telemetry event" }, { status: 500 });
  }

  return NextResponse.json({ success: true }, { status: 201 });
}
