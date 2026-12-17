import type { Metadata } from "next";
import Grain from "@/components/brutal/grain/Grain";

export const metadata: Metadata = { title: "Version 6, Grain" };

export default function Page() {
  return <Grain />;
}
