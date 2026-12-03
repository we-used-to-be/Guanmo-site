"use client";
import { ScreenshotDemo } from "./screenshot-demo";
const stages = ["user-shot-04.png", "user-shot-05.png", "user-shot-06.png", "user-shot-07.png"];
export function ArtifactsSection() {
 return <section className="story-section" aria-label="阅读成果">
  <div className="section-heading"><h2>让阅读留下痕迹</h2><p>选中文字，添加批注或高亮，沉淀阅读成果。</p></div>
  <ScreenshotDemo kind="artifacts" stages={stages} label="选中文字并添加高亮，在阅读成果中查看保存的内容。" />
 </section>;
}
