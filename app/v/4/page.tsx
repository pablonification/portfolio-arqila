import type { Metadata } from "next";
import FocusPage from "@/components/brutal/focus/FocusPage";

// This is the new home page: visitors given the new version see it at "/". Search engines are pointed there.
export const metadata: Metadata = { alternates: { canonical: "/" }, robots: { index: true, follow: true } };

export default function Page() {
  return <FocusPage />;
}
