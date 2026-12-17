import type { Metadata } from "next";
import FocusPage from "@/components/brutal/v41/focus/FocusPage";

// A frozen copy of version 4 as it was before the display font, logos and
// music changes, kept so the two can be compared side by side.
export const metadata: Metadata = { title: "Version 4.1, Focus (earlier)" };

export default function Page() {
  return <FocusPage />;
}
