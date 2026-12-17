import type { Metadata } from "next";
import localFont from "next/font/local";
import Live from "@/components/brutal/live/Live";

// The typewriter line every gig poster has somewhere.
const typewriter = localFont({
  src: [
    { path: "../../fonts/courier-prime.woff2", weight: "400" },
    { path: "../../fonts/courier-prime-bold.woff2", weight: "700" },
  ],
  variable: "--font-typewriter",
  display: "swap",
  fallback: ["Courier New", "monospace"],
});

export const metadata: Metadata = { title: "Version 3, Live" };

export default function Page() {
  return <Live fontClass={typewriter.variable} />;
}
