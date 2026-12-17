"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { useBoringMode } from "@/components/home/useBoringMode";

const PLAIN_ICON = "/icon-plain.png";

/**
 * The tab icon is the dropout bear; boring mode swaps it for the plain face.
 * The new design has its own icon (the album cover) and no boring mode, so it is left alone.
 * The links stay in place and only their address changes, so the framework
 * that put them in the page never finds one missing.
 */
export default function BoringFavicon() {
  const [boring] = useBoringMode();
  const pathname = usePathname();

  useEffect(() => {
    document
      .querySelectorAll<HTMLLinkElement>('link[rel="icon"], link[rel="shortcut icon"]')
      .forEach((link) => {
        // Remember the bear's address the first time, to switch back to it.
        link.dataset.fun ??= link.getAttribute("href") ?? "";
        if (link.dataset.fun.startsWith("/v/")) return;
        const next = boring ? PLAIN_ICON : link.dataset.fun;
        if (link.getAttribute("href") !== next) link.setAttribute("href", next);
      });
  }, [boring, pathname]);

  return null;
}
