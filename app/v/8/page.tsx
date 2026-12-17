import type { Metadata } from "next";
import Riso from "@/components/brutal/riso/Riso";

export const metadata: Metadata = { title: "Version 8, Riso" };

export default function Page() {
  return <Riso />;
}
