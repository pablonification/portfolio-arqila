import type { Metadata } from "next";
import localFont from "next/font/local";
import Paper from "@/components/brutal/paper/Paper";

const mono = localFont({
  src: "../../fonts/jetbrains-mono.woff2",
  variable: "--font-mono",
  weight: "400 800",
  display: "swap",
  fallback: ["ui-monospace", "Menlo", "monospace"],
});

export const metadata: Metadata = { title: "Version 1, Paper" };

export default function Page() {
  return <Paper fontClass={mono.variable} />;
}
