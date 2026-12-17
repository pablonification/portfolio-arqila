import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./brutal.css";

// Drafts to choose between, kept out of search results. Version 4 is the one in use: its pages turn search back on for themselves.
export const metadata: Metadata = { robots: { index: false, follow: false } };

// The same outer box the original site's pages sit in, without its nav, footer and background.
export default function VersionsLayout({ children }: { children: ReactNode }) {
  return (
    <div className="site-content relative z-0 min-h-[100dvh] overflow-x-clip">
      <main>{children}</main>
    </div>
  );
}
