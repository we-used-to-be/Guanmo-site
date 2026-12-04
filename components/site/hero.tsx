"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowDownToLine, ExternalLink } from "lucide-react";
import { latestRelease } from "./latest-release";
import { microsoftStoreUrl, releasesUrl, webAppUrl } from "./site-links";

const assetBasePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function Hero() {
  const reduced = useReducedMotion();
  const { scrollY } = useScroll();
  const copyY = useTransform(scrollY, [0, 320], [0, 160]);
  return (
    <section className="hero" id="top">
      <motion.div className="hero-copy" style={{ y: reduced ? 0 : copyY }}>
        <h1>轻量、智能的文档阅读器</h1>
        <p className="hero-lede">基于 Tauri 构建，借助 AI 理解文档内容，让阅读与整理更轻松。</p>
        <div className="hero-actions">
          <a className="button button--secondary" href={microsoftStoreUrl} target="_blank" rel="noreferrer">
            <span className="store-icon"><Image src={`${assetBasePath}/assets/microsoft-store-badge-light.svg`} alt="" width={161} height={44} /></span>
            微软商店
          </a>
          <a className="button button--primary" href={latestRelease?.installerUrl ?? releasesUrl} target="_blank" rel="noreferrer">
            <ArrowDownToLine size={17} aria-hidden="true" />
            下载 Windows 版
          </a>
          <a className="button button--secondary" href={webAppUrl} target="_blank" rel="noreferrer">
            <ExternalLink size={16} aria-hidden="true" />
            在线体验
          </a>
        </div>
      </motion.div>

      <div className="hero-product-frame">
        <div className="hero-product-screen">
          <Image
            className="hero-product-image"
            src={`${assetBasePath}/assets/user-shot-04.png`}
            alt="观墨普通模式下的文档阅读界面与 AI 助手"
            width={1440}
            height={900}
            priority
            sizes="(max-width: 760px) calc(100vw - 36px), (max-width: 1200px) 92vw, 1180px"
          />

        </div>
      </div>
    </section>
  );
}
