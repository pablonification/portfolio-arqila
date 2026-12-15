import type { ReactNode } from "react";

export type StoryImage = { src: string; alt: string; width: number; height: number };

/** Everything below the cover on a project page. */
export type Story = {
  problem: { heading: string; highlight?: string; paragraphs: string[] };
  steps?: { heading: string; aside?: string; items: { title: string; text: string }[] };
  /** Real screens, shown as frames on a strip of film. `note` is printed under the frame. */
  gallery: (StoryImage & { note?: string })[];
  /** One long screenshot of the whole site, shown in a browser window that scrolls. */
  fullPage?: StoryImage & { address: string };
  built: string[];
  extras: { heading: string; aside?: string; content: ReactNode }[];
  stack: { name: string; icon: ReactNode }[];
  stackAside?: string;
};
