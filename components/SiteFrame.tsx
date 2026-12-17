import type { ReactNode } from "react";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import DynamicGradient from "@/components/DynamicGradient";

/** The original site's frame: its moving background, nav and footer around a page. The new version's pages bring their own. */
export default function SiteFrame({ children }: { children: ReactNode }) {
  return (
    <>
      <DynamicGradient />
      <div className="site-content relative z-0 min-h-[100dvh] overflow-x-clip">
        <NavBar />
        <main>{children}</main>
        <Footer />
      </div>
    </>
  );
}
