"use client";

import { BellRing, BookOpenText, Brain, FilePenLine, Globe, Library, ListChecks, ScanText } from "lucide-react";
import { ScreenshotDemo } from "./screenshot-demo";

const stages = ["user-shot-01.png", "user-shot-02.png", "user-shot-03.png", "user-shot-04.png"];
const capabilities = [
  { icon: ScanText, label: "读取选区与上下文" },
  { icon: BookOpenText, label: "阅读文档" },
  { icon: FilePenLine, label: "改写选区" },
  { icon: Library, label: "检索知识库" },
  { icon: Globe, label: "联网搜索" },
  { icon: Brain, label: "长期记忆" },
  { icon: ListChecks, label: "查找阅读成果" },
  { icon: BellRing, label: "生成提醒" },
];

export function AiSection() {
  return (
    <section className="story-section" aria-label="AI 辅助阅读">
      <div className="section-heading"><h2>选中内容，让 AI 来解释</h2><p>选中文字，通过右键菜单发起提问，让疑问烟消云散。</p></div>
      <ScreenshotDemo kind="ai" stages={stages} label="选中文字，通过右键菜单选择解释，在助手中查看回答。" />
      <div className="ai-capabilities" aria-label="AI 助手能力">
        {capabilities.map(({ icon: Icon, label }) => <div key={label}><Icon size={24} aria-hidden="true" /><span>{label}</span></div>)}
      </div>
    </section>
  );
}
