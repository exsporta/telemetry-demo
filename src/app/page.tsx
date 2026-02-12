import { supabase } from "@/lib/supabase";

type EventRow = {
  id: number;
  created_at: string;
  keydown_count: number;
  paste_count: number;
  focus_count: number;
};

export default async function Home() {
  const { data, error } = await supabase
    .from("events")
    .select("id, created_at, keydown_count, paste_count, focus_count")
    .order("created_at", { ascending: false })
    .limit(100);

  const rows = (data as EventRow[] | null) ?? [];

  return (
    <main style={{ padding: 24, fontFamily: "Arial, sans-serif" }}>
      <h1>Telemetry Events</h1>
      {error ? <p>Failed to load events: {error.message}</p> : null}
      <table
        style={{ borderCollapse: "collapse", width: "100%", maxWidth: 900 }}
        border={1}
        cellPadding={8}
      >
        <thead>
          <tr>
            <th>created_at</th>
            <th>keydown_count</th>
            <th>paste_count</th>
            <th>focus_count</th>
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td colSpan={4}>No events yet.</td>
            </tr>
          ) : (
            rows.map((row) => (
              <tr key={row.id}>
                <td>{new Date(row.created_at).toLocaleString()}</td>
                <td>{row.keydown_count}</td>
                <td>{row.paste_count}</td>
                <td>{row.focus_count}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </main>
  );
}
