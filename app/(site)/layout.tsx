import type { ReactNode } from "react";
import SiteFrame from "@/components/SiteFrame";

// Every page of the original site sits inside its nav, footer and background.
export default function SiteLayout({ children }: { children: ReactNode }) {
  return <SiteFrame>{children}</SiteFrame>;
}
