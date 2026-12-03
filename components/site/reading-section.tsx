"use client";

import Image from "next/image";
import { useRef } from "react";
import { useReducedMotion } from "motion/react";
import { useCenteredDemo } from "./use-centered-demo";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function ReadingSection() {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useCenteredDemo(ref);
  const reduced = useReducedMotion();
  return (
    <section className="story-section virtualization-section" aria-labelledby="virtualization-title">
      <div className="section-heading"><h2 id="virtualization-title">虚拟化渲染，轻松阅读长文</h2><p>只渲染阅读位置附近的内容，让长文预览更轻盈。</p></div>
      <div ref={ref} className={`virtualization-stage virtual-demo ${visible && !reduced ? "demo-playing" : ""} ${reduced ? "demo-reduced" : ""}`} role="img" aria-label="文档先完整显示，阅读位置附近的文字聚焦，随后出现对齐正文的观墨窗口。">
        <div className="virtual-document" aria-hidden="true">
          <div className="virtual-extra virtual-extra--before"><strong>山间观察笔记</strong><p>沿着山路出发，记录一路经过的溪谷、林地与光影。</p></div>
          <div className="virtual-document-image"><Image src={`${base}/assets/guanmo-virtualization.png`} alt="" width={1440} height={900} sizes="(max-width: 760px) 90vw, 1000px" /></div>
          <div className="virtual-extra virtual-extra--after"><strong>继续向山里走</strong><p>山路延伸到林间，脚下的石阶随着坡度缓缓向上。</p><p>再往前，树影与水声逐渐远去，笔记仍在继续。</p></div>
        </div>
        <div className="virtual-fade virtual-fade--before" aria-hidden="true" />
        <div className="virtual-fade virtual-fade--after" aria-hidden="true" />
        <div className="virtual-window"><Image src={`${base}/assets/guanmo-virtualization.png`} alt="" width={1440} height={900} sizes="(max-width: 760px) 90vw, 1000px" /></div>
      </div>
    </section>
  );
}
