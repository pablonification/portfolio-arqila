import type { Metadata } from "next";
import Board from "@/components/brutal/board/Board";

export const metadata: Metadata = { title: "Version 5, Board" };

export default function Page() {
  return <Board />;
}
