"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import {
  BookOpenText,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Layers3,
  MessageCircleMore,
  MoonStar,
  Paintbrush2,
  PanelsTopLeft,
  Quote,
  Sparkles,
  SunMedium,
} from "lucide-react";
import { useInView, useReducedMotion } from "motion/react";

const assetBasePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const categories = [
  {
    id: "reading",
    label: "阅读",
    items: [
      { title: "浮动目录", description: "更简洁的目录样式，更佳的使用体验（到设置－编辑器－目录样式更改）。", visual: "toc", icon: PanelsTopLeft },
      { title: "全屏背景", description: "为全屏阅读挑选背景，更符合自己的风格。", image: "user-shot-11.png", icon: MoonStar },
      { title: "阅读时长", description: "记录阅读时光，见证点滴积累。", image: "user-shot-09.png", icon: Clock3 },
      { title: "左下角文案自定义", description: "在阅读区一角，留下喜欢的话。", visual: "quote", icon: Quote },
    ],
  },
  {
    id: "appearance",
    label: "外观",
    items: [
      { title: "自定义主题", description: "调整界面颜色，搭配自己的阅读习惯。", image: "user-shot-10.png", icon: Paintbrush2 },
      { title: "阅读排版", description: "配置合适的字号、行距与页面宽度。", visual: "typography", icon: BookOpenText },
      { title: "AI 助手动画", description: "灵动的助手形象，为 AI 使用体验添彩。", visual: "assistant", icon: Sparkles },
    ],
  },
  {
    id: "ai",
    label: "AI",
    items: [
      { title: "结合上下文解释", description: "添加选区时，可自动或指定读取上下文，更好地完成回复。", visual: "context", icon: MessageCircleMore },
      { title: "AI 助手小窗", description: "全屏模式下将 AI 助手收成小窗，边看正文边交流。", image: "user-shot-13.png", icon: PanelsTopLeft },
      { title: "模型由你选择", description: "自行配置模型服务，也可连接 Ollama。", image: "guanmo-model-settings.png", icon: Layers3 },
    ],
  },
];

type FeatureItem = (typeof categories)[number]["items"][number];

export function FeatureCardsSection() {
  const [active, setActive] = useState(categories[0].id);
  const railRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const category = categories.find((item) => item.id === active) ?? categories[0];

  const selectCategory = (id: string) => {
    setActive(id);
    railRef.current?.scrollTo({ left: 0, behavior: reduced ? "instant" : "smooth" });
  };

  const scrollCards = (direction: -1 | 1) => {
    railRef.current?.scrollBy({ left: direction * railRef.current.clientWidth * 0.78, behavior: reduced ? "instant" : "smooth" });
  };

  return (
    <section className="feature-cards-section" id="features" aria-labelledby="feature-cards-title">
      <div className="feature-cards-heading">
        <div>
          <h2 id="feature-cards-title">让阅读按你的习惯展开</h2>
          <p>从目录、主题到 AI 助手，把常用的小功能放在顺手的位置。</p>
        </div>
        <div className="feature-controls">
          <div className="feature-tabs" role="tablist" aria-label="按类别查看功能">
            {categories.map((item) => (
              <button
                key={item.id}
                id={`feature-tab-${item.id}`}
                type="button"
                role="tab"
                aria-selected={active === item.id}
                aria-controls="feature-panel"
                tabIndex={active === item.id ? 0 : -1}
                className={active === item.id ? "feature-tab feature-tab--active" : "feature-tab"}
                onClick={() => selectCategory(item.id)}
                onKeyDown={(event) => {
                  if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
                  event.preventDefault();
                  const index = categories.findIndex((entry) => entry.id === active);
                  const next = (index + (event.key === "ArrowRight" ? 1 : categories.length - 1)) % categories.length;
                  selectCategory(categories[next].id);
                  document.getElementById(`feature-tab-${categories[next].id}`)?.focus();
                }}
              >
                {item.label}
              </button>
            ))}
          </div>
          <div className="feature-arrows">
            <button type="button" onClick={() => scrollCards(-1)} aria-label="查看前一张功能卡片"><ChevronLeft size={18} /></button>
            <button type="button" onClick={() => scrollCards(1)} aria-label="查看后一张功能卡片"><ChevronRight size={18} /></button>
          </div>
        </div>
      </div>

      <div
        className="feature-rail"
        data-category={category.id}
        id="feature-panel"
        role="tabpanel"
        aria-labelledby={`feature-tab-${category.id}`}
        ref={railRef}
        key={category.id}
      >
        {category.items.map((feature) => <FeatureCard key={feature.title} feature={feature} />)}
      </div>
      <p className="feature-rail-hint">左右滑动，继续查看</p>
    </section>
  );
}

function FeatureCard({ feature }: { feature: FeatureItem }) {
  const cardRef = useRef<HTMLElement>(null);
  const inView = useInView(cardRef, { amount: 0.25 });
  const Icon = feature.icon;
  const image = "image" in feature ? feature.image : undefined;
  const visual = "visual" in feature ? feature.visual : undefined;
  const focus = feature.title === "阅读时长" ? "stats" : feature.title === "自定义主题" ? "theme" : feature.title === "AI 助手小窗" ? "window" : feature.title === "模型由你选择" ? "model" : undefined;

  return (
    <article ref={cardRef} className={`feature-card ${inView ? "card-in-view" : ""}`}>
      <div className="feature-card-copy">
        <span className="feature-card-mark"><Icon size={17} aria-hidden="true" /></span>
        <h3>{feature.title}</h3>
        <p>{feature.description}</p>
      </div>
      <div className={`feature-card-art ${image ? "feature-card-art--image" : `feature-card-art--${visual}`} ${focus ? `feature-card-art--focus focus-${focus}` : ""}`}>
        {image ? (
          <>
            <Image src={`${assetBasePath}/assets/${image}`} alt="" width={960} height={540} sizes="(max-width: 700px) 82vw, 380px" />
            {focus && <Image className="focus-detail" src={`${assetBasePath}/assets/${image}`} alt="" width={960} height={540} sizes="(max-width: 700px) 82vw, 380px" />}
          </>
        ) : <FeatureGraphic type={visual} />}
      </div>
    </article>
  );
}

function FeatureGraphic({ type }: { type?: string }) {
  if (type === "time") {
    return <div className="graphic-time" aria-hidden="true"><Clock3 size={34} /><span>阅读时长</span></div>;
  }
  if (type === "quote") {
    return <div className="graphic-quote-preview" aria-hidden="true"><div className="quote-document"><strong>山间观察笔记</strong><i /><i /><i /><strong>林间的光</strong><i /><i /></div><span>人闲桂花落，夜静春山空。</span></div>;
  }
  if (type === "toc") {
    return <div className="graphic-toc" aria-hidden="true"><div className="graphic-toc-document"><i /><i /><i /><i /><i /><i /><i /></div><div className="graphic-toc-rail"><i /><i /><i /><i /><i /><i /><i /></div></div>;
  }
  if (type === "typography") {
    return <div className="graphic-typography" aria-hidden="true"><div className="graphic-typography-controls"><span>字号<i /></span><span>行距<i /></span><span>页面宽度<i /></span></div></div>;
  }
  if (type === "context") {
    return <div className="graphic-context" aria-hidden="true">
      <span className="graphic-context-frame" />
      <p>阅读时，前后的语境往往藏着理解的线索。</p>
      <p>选中的文字，是问题的起点。</p>
      <p>结合上下文，回答也更加完整。</p>
    </div>;
  }
  if (type === "assistant") {
    return <div className="graphic-idle-assistant" aria-hidden="true"><svg viewBox="0 0 64 64" fill="none"><defs><radialGradient id="siteAssistantBody" cx="30%" cy="24%" r="78%"><stop offset="0%" stopColor="#F7FAFC" /><stop offset="44%" stopColor="#E8F0F4" /><stop offset="100%" stopColor="#D6E3EA" /></radialGradient></defs><g className="site-assistant-core"><circle cx="32" cy="32" r="23" fill="url(#siteAssistantBody)" stroke="#AFC3CF" strokeWidth="1.5" /><g className="site-assistant-face"><ellipse className="site-assistant-eye" cx="24.5" cy="31.5" rx="3.1" ry="4.3" fill="#58707C" /><ellipse className="site-assistant-eye" cx="39.5" cy="31.5" rx="3.1" ry="4.3" fill="#58707C" /></g></g></svg><div className="assistant-copy"><strong>Momo</strong><span /><span /><span /></div></div>;
  }
  return <div className="graphic-models"><span><SunMedium size={15} />OpenAI 兼容</span><span><MoonStar size={15} />Ollama</span><span className="graphic-models-check">✓</span></div>;
}
