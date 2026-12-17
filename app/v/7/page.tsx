import type { Metadata } from "next";
import Window from "@/components/brutal/window/Window";

export const metadata: Metadata = { title: "Version 7, Window" };

export default function Page() {
  return <Window />;
}
