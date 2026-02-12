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

function createRequestId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

export async function POST(request: Request) {
  const requestId = createRequestId();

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

  try {
    const { error } = await supabase.from("events").insert({
      project_id: payload.projectId,
      keydown_count: payload.keydown,
      paste_count: payload.paste,
      focus_count: payload.focus,
    });

    if (error) {
      console.error("[telemetry] Failed to store event", {
        requestId,
        projectId: payload.projectId,
        code: error.code,
        message: error.message,
        details: error.details,
        hint: error.hint,
      });

      return NextResponse.json(
        { error: "Failed to store telemetry event", requestId },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true }, { status: 201 });
  } catch (error) {
    console.error("[telemetry] Unexpected server error", {
      requestId,
      projectId: payload.projectId,
      error,
    });

    return NextResponse.json(
      { error: "Unexpected server error", requestId },
      { status: 500 }
    );
  }
}
