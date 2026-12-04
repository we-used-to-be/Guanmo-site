"use client";

import Image from "next/image";
import { useRef } from "react";
import { useReducedMotion } from "motion/react";
import { useCenteredDemo } from "./use-centered-demo";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function ScreenshotDemo({ kind, stages, label }: { kind: "ai" | "artifacts"; stages: string[]; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useCenteredDemo(ref);
  const reduced = useReducedMotion();
  return (
    <div ref={ref} className={`screenshot-sequence demo-${kind} ${visible && !reduced ? "demo-playing" : ""} ${reduced ? "demo-reduced" : ""}`} role="img" aria-label={label}>
      <div className="demo-canvas">
      {stages.map((src, index) => <div key={src} className={`screenshot-sequence-layer demo-frame demo-frame-${index}`}><Image src={`${base}/assets/${src}`} alt="" width={1440} height={900} sizes="(max-width: 760px) 94vw, 1180px" /></div>)}
      <span className="demo-selection" aria-hidden="true" />
      <span className="demo-cursor" aria-hidden="true"><svg viewBox="0 0 24 28"><path d="M3 2v21l5.5-5.3 3.4 8 3.3-1.5-3.4-7.7h7.5L3 2Z" /></svg></span>
      <span className="demo-click" aria-hidden="true" />
      {kind === "artifacts" && <span className="demo-click demo-click-entry" aria-hidden="true" />}
      </div>
    </div>
  );
}
