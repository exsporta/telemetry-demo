/**
 * Minimal custom 404 page for App Router.
 * Replaces generic platform 404 output with a project-specific fallback.
 */
export default function NotFound() {
  return (
    <main style={{ padding: "2rem", fontFamily: "sans-serif" }}>
      <h1 style={{ marginBottom: "0.5rem" }}>404 - Page not found</h1>
      <p style={{ margin: 0 }}>The page you requested does not exist.</p>
    </main>
  );
}
