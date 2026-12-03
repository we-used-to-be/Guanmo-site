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
import { useReducedMotion } from "motion/react";

const assetBasePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const categories = [
  {
    id: "reading",
    label: "阅读",
    items: [
      { title: "浮动目录", description: "移到正文边缘即可展开目录，切换章节更直接。", image: "guanmo-toc.png", icon: PanelsTopLeft },
      { title: "全屏背景", description: "为全屏阅读挑选背景，让长时间阅读更合眼。", image: "user-shot-11.png", icon: MoonStar },
      { title: "阅读时长", description: "回顾每天花在文档上的时间。", visual: "time", icon: Clock3 },
      { title: "左下角名言", description: "在阅读区一角，留一句喜欢的话。", image: "user-shot-08.png", icon: Quote },
    ],
  },
  {
    id: "appearance",
    label: "外观",
    items: [
      { title: "自定义主题", description: "调整界面颜色，搭配自己的阅读习惯。", image: "user-shot-10.png", icon: Paintbrush2 },
      { title: "阅读排版", description: "按文档切换字号、行距与页面宽度。", image: "guanmo-reading.png", icon: BookOpenText },
      { title: "助手状态动画", description: "对话状态轻轻变化，生成进度一眼可见。", visual: "assistant", icon: Sparkles },
    ],
  },
  {
    id: "ai",
    label: "AI",
    items: [
      { title: "结合上下文解释", description: "从选中的段落出发，让 AI 参考附近内容。", image: "user-shot-04.png", icon: MessageCircleMore },
      { title: "AI 助手小窗", description: "把助手收成小窗，边看正文边继续交流。", image: "user-shot-13.png", icon: PanelsTopLeft },
      { title: "模型由你选择", description: "配置常用模型服务，也可连接 Ollama。", image: "guanmo-model-settings.png", icon: Layers3 },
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
  const Icon = feature.icon;
  const image = "image" in feature ? feature.image : undefined;
  const visual = "visual" in feature ? feature.visual : undefined;

  return (
    <article className="feature-card">
      <div className={`feature-card-art ${image ? "feature-card-art--image" : `feature-card-art--${visual}`}`}>
        {image ? (
          <Image src={`${assetBasePath}/assets/${image}`} alt="" width={960} height={540} sizes="(max-width: 700px) 82vw, 300px" />
        ) : <FeatureGraphic type={visual} />}
        <span className="feature-card-mark"><Icon size={15} aria-hidden="true" /></span>
      </div>
      <div className="feature-card-copy">
        <h3>{feature.title}</h3>
        <p>{feature.description}</p>
      </div>
    </article>
  );
}

function FeatureGraphic({ type }: { type?: string }) {
  if (type === "time") {
    return <div className="graphic-time" aria-hidden="true"><Clock3 size={34} /><span>阅读时长</span></div>;
  }
  if (type === "quote") {
    return <div className="graphic-quote" aria-hidden="true"><Quote size={27} /><div><i /><i /><i /></div></div>;
  }
  if (type === "assistant") {
    return <div className="graphic-assistant"><span className="assistant-orb"><Sparkles size={23} aria-hidden="true" /></span><div><i /><i /><i /></div><strong>正在整理回答</strong></div>;
  }
  return <div className="graphic-models"><span><SunMedium size={15} />OpenAI 兼容</span><span><MoonStar size={15} />Ollama</span><span className="graphic-models-check">✓</span></div>;
}
