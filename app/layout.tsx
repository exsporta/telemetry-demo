/**
 * Root App Router layout required by Next.js.
 * Provides document-level <html> and <body> wrappers for all routes.
 */
import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Telemetry Demo",
  description: "Telemetry dashboard",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
