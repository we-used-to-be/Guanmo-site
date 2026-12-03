"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { Reveal } from "./reveal";
import { guideUrl, webAppUrl } from "./site-links";

const faqs = [
  { question: "观墨可以直接编辑 Markdown 吗？", answer: "可以。支持源码编辑、预览和分屏。开启预览内源码编辑后，按 Alt + 左键即可编辑对应的段落、表格或代码块。" },
  { question: "观墨免费吗？", answer: "观墨是 MIT 许可证下的开源项目。Windows 安装包可以从 GitHub Releases 获取。" },
  { question: "如何启用 AI？支持本地模型吗？", answer: "在桌面版设置中配置模型服务地址和模型，按服务要求填写 API Key。观墨支持 OpenAI 兼容接口和 Ollama 等本地模型服务。" },
  { question: "我的文档会上传到观墨服务器吗？", answer: "观墨开发者不运营接收用户文档、知识库或聊天内容的服务器。使用远程 AI、Embedding 或联网搜索时，请求所需内容会发送给你选择的服务商；Markdown 本地阅读与编辑不依赖这些服务。" },
  {
    question: "Windows 版和网页版有什么区别？",
    answer: <>
      <a href={webAppUrl} target="_blank" rel="noreferrer">网页版</a>可体验 Markdown 阅读、编辑和预览。知识库、长期记忆和持久化阅读成果需要 Windows 桌面版。macOS 暂无预编译版本。详见<a href={guideUrl} target="_blank" rel="noreferrer">使用手册</a>。
    </>,
  },
];

export function FaqSection() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section className="story-section faq-section" id="faq">
      <div className="faq-layout">
        <Reveal className="section-intro">
          <h2>常见问题</h2>
          <p>关于 Markdown 阅读、AI 配置与文档隐私。</p>
        </Reveal>

        <div className="faq-list">
          {faqs.map((faq, index) => {
            const isOpen = active === index;
            return (
              <div className={`faq-item ${isOpen ? "faq-item--open" : ""}`} key={faq.question}>
                <button type="button" className="faq-trigger" aria-expanded={isOpen} onClick={() => setActive(isOpen ? null : index)}>
                  <span>{faq.question}</span>
                  <ChevronDown size={17} strokeWidth={1.6} />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div className="faq-answer" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }}>
                      <p>{faq.answer}</p>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
