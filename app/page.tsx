/**
 * Root dashboard placeholder page.
 * Renders safely even when Supabase environment variables are missing.
 */
import { getSupabaseServerClient } from "@/lib/supabase";

type EventRow = {
  created_at: string | null;
  project_id: string | null;
  keydown_count: number | null;
  paste_count: number | null;
  focus_count: number | null;
};

export default async function Page() {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    return (
      <main style={{ padding: "2rem", fontFamily: "sans-serif" }}>
        <h1 style={{ marginBottom: "0.5rem" }}>Telemetry Dashboard</h1>
        <p style={{ margin: 0 }}>Supabase is not configured for this environment yet.</p>
      </main>
    );
  }

  const supabase = getSupabaseServerClient();

  let rows: EventRow[] = [];
  let hasError = false;

  try {
    const { data, error } = await supabase
      .from("events")
      .select("created_at, project_id, keydown_count, paste_count, focus_count")
      .order("created_at", { ascending: false })
      .limit(25);

    if (error) {
      hasError = true;
    } else {
      rows = (data ?? []) as EventRow[];
    }
  } catch {
    hasError = true;
  }

  return (
    <main style={{ padding: "2rem", fontFamily: "sans-serif" }}>
      <h1 style={{ marginBottom: "1rem" }}>Telemetry Dashboard</h1>

      {hasError ? <p>Unable to load events right now.</p> : null}

      {!hasError && rows.length === 0 ? <p>No events found yet.</p> : null}

      {!hasError && rows.length > 0 ? (
        <table cellPadding={8} style={{ borderCollapse: "collapse", width: "100%" }}>
          <thead>
            <tr>
              <th align="left">created_at</th>
              <th align="left">project_id</th>
              <th align="right">keydown_count</th>
              <th align="right">paste_count</th>
              <th align="right">focus_count</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, index) => (
              <tr key={`${row.created_at ?? ""}-${row.project_id ?? ""}-${index}`}>
                <td>{row.created_at ?? ""}</td>
                <td>{row.project_id ?? ""}</td>
                <td align="right">{row.keydown_count ?? 0}</td>
                <td align="right">{row.paste_count ?? 0}</td>
                <td align="right">{row.focus_count ?? 0}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : null}
    </main>
  );
}
