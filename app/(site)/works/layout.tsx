import type { ReactNode } from "react";
import KeepDesign from "@/components/KeepDesign";

/** The original site's project pages: links on them stay in the original design. */
export default function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <KeepDesign design="old" />
      {children}
    </>
  );
}
