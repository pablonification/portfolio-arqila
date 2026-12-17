"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import s from "./VersionSwitch.module.css";

const versions = ["1", "2", "3", "4", "4.1", "5", "6", "7", "8", "9"];

/** Review tool: flips between the versions. Goes away once one is picked. */
export default function VersionSwitch({ current }: { current: string }) {
  // Only on the draft addresses (/v/...). Version 4 is also what visitors get on the real addresses, and they should not see this.
  const [draft, setDraft] = useState(false);
  useEffect(() => setDraft(window.location.pathname.startsWith("/v/")), []);
  if (!draft) return null;
  return (
    <nav className={s.switch} aria-label="Design versions">
      {versions.map((version) => (
        <Link
          key={version}
          href={`/v/${version}`}
          aria-current={version === current ? "page" : undefined}
          scroll
        >
          {version}
        </Link>
      ))}
    </nav>
  );
}
