import type { Metadata } from "next";
import localFont from "next/font/local";
import Signal from "@/components/brutal/signal/Signal";

// The blocky letters a TV prints over the picture.
const osd = localFont({
  src: "../../fonts/vt323.woff2",
  variable: "--font-osd",
  weight: "400",
  display: "swap",
  fallback: ["ui-monospace", "Menlo", "monospace"],
});

export const metadata: Metadata = { title: "Version 2, Signal" };

export default function Page() {
  return <Signal fontClass={osd.variable} />;
}
