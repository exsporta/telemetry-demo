import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

type TelemetryPayload = {
  projectId: string;
  keydown: number;
  paste: number;
  focus: number;
};

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as Partial<TelemetryPayload>;

    if (!body.projectId || typeof body.projectId !== "string") {
      return NextResponse.json({ error: "projectId is required" }, { status: 400 });
    }

    const keydown = Number(body.keydown ?? 0);
    const paste = Number(body.paste ?? 0);
    const focus = Number(body.focus ?? 0);

    if ([keydown, paste, focus].some((n) => !Number.isFinite(n) || n < 0)) {
      return NextResponse.json(
        { error: "keydown, paste, and focus must be non-negative numbers" },
        { status: 400 },
      );
    }

    const { error } = await supabase.from("events").insert({
      project_id: body.projectId,
      keydown_count: Math.floor(keydown),
      paste_count: Math.floor(paste),
      focus_count: Math.floor(focus),
    });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ ok: true }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload" }, { status: 400 });
  }
}
