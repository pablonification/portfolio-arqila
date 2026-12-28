import type { ReactNode } from "react";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import DynamicGradient from "@/components/DynamicGradient";
import KeepDesign from "@/components/KeepDesign";
import Runway from "@/components/Runway";
import { RUNWAY_START } from "@/lib/runway";

/** The original site's frame: its moving background, nav and footer around a page. The new version's pages bring their own. */
export default function SiteFrame({ children }: { children: ReactNode }) {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: RUNWAY_START }} />
      <KeepDesign design="old" />
      <DynamicGradient />
      <div className="site-content site-frame relative z-0 min-h-[100dvh] overflow-x-clip">
        <NavBar />
        <main>{children}</main>
        <Footer />
      </div>
      <Runway />
    </>
  );
}
