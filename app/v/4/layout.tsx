import type { ReactNode } from "react";
import KeepDesign from "@/components/KeepDesign";

/** The new version's pages: links on them stay in the new design. */
export default function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <KeepDesign design="new" />
      {children}
    </>
  );
}
