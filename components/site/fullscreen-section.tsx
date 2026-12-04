"use client";

import Image from "next/image";
import { useRef } from "react";
import { useReducedMotion } from "motion/react";
import { useCenteredDemo } from "./use-centered-demo";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function FullscreenSection() {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useCenteredDemo(ref);
  const reduced = useReducedMotion();
  return (
    <section className="story-section fullscreen-section" aria-labelledby="fullscreen-title">
      <div className="section-heading"><h2 id="fullscreen-title">全屏阅读，把视线留在正文</h2><p>专注文档本身，隔绝外部干扰；配合顶部控制条，轻松操作。</p></div>
      <div ref={ref} className={`fullscreen-demo ${visible && !reduced ? "demo-playing" : ""} ${reduced ? "demo-reduced" : ""}`} role="img" aria-label="普通模式点击全屏按钮，进入全屏阅读并显示顶部控制条">
        <div className="fullscreen-canvas">
        <div className="fullscreen-shot fullscreen-shot--normal"><Image src={`${base}/assets/user-shot-01.png`} alt="" width={1440} height={900} sizes="(max-width: 760px) 92vw, 1040px" /></div>
        <div className="fullscreen-shot fullscreen-shot--immersive"><Image src={`${base}/assets/user-shot-12.png`} alt="" width={1440} height={900} sizes="(max-width: 760px) 92vw, 1040px" /></div>
        <span className="demo-cursor fullscreen-demo-cursor" aria-hidden="true"><svg viewBox="0 0 24 28"><path d="M3 2v21l5.5-5.3 3.4 8 3.3-1.5-3.4-7.7h7.5L3 2Z" /></svg></span>
        <span className="demo-click fullscreen-demo-click" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
