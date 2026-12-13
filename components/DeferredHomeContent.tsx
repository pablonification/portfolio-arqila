"use client";

import dynamic from "next/dynamic";
import { Component, useEffect, useRef, useState, type ReactNode } from "react";
import { LanyardSkeleton, TechStackSkeleton } from "@/components/LoadingState";

const Lanyard = dynamic(() => import("@/components/Lanyard"), { ssr: false, loading: LanyardSkeleton });
const TechStack = dynamic(() => import("@/components/TechStackCard"), { ssr: false, loading: TechStackSkeleton });

function NearViewport({ children, fallback }: { children: ReactNode; fallback: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (!("IntersectionObserver" in window)) { setReady(true); return; }
    // Starting the 3D scene or physics costs hundreds of milliseconds on a
    // phone. Doing it mid-scroll (e.g. after a nav tap) freezes the scroll and
    // the nav highlight, so wait until scrolling stops and the page is idle.
    let near = false;
    let stillTimer = 0;
    let idleHandle = 0;
    const hasIdle = "requestIdleCallback" in window;
    const cancelPending = () => {
      window.clearTimeout(stillTimer);
      if (hasIdle) window.cancelIdleCallback(idleHandle); else window.clearTimeout(idleHandle);
    };
    const mount = () => {
      near = false;
      window.removeEventListener("scroll", onScroll);
      setReady(true);
    };
    const mountWhenIdle = () => {
      idleHandle = hasIdle
        ? window.requestIdleCallback(mount, { timeout: 500 })
        : window.setTimeout(mount, 50);
    };
    const waitForStill = () => {
      cancelPending();
      stillTimer = window.setTimeout(mountWhenIdle, 150);
    };
    const onScroll = () => { if (near) waitForStill(); };
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      near = true;
      observer.disconnect();
      waitForStill();
    }, { rootMargin: "600px 0px" });
    if (ref.current) observer.observe(ref.current);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      cancelPending();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);
  return <div ref={ref} className="h-full min-w-0">{ready ? children : fallback}</div>;
}

class ContactFallback extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() {
    return this.state.failed ? (
      <div className="flex h-screen items-center justify-center">
        <a href="mailto:arqilasp@gmail.com" className="rounded-2xl bg-white/80 px-8 py-6 text-xl font-medium shadow-lg">Let's connect →</a>
      </div>
    ) : this.props.children;
  }
}

export function DeferredLanyard() {
  return <NearViewport fallback={<LanyardSkeleton />}><ContactFallback><Lanyard /></ContactFallback></NearViewport>;
}

export function DeferredTechStack() {
  return <NearViewport fallback={<TechStackSkeleton />}><TechStack /></NearViewport>;
}
