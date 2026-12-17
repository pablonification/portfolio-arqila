import type { Metadata } from "next";
import Cut from "@/components/brutal/cut/Cut";

export const metadata: Metadata = { title: "Version 9, Cut" };

export default function Page() {
  return <Cut />;
}
