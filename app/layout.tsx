import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

const title = "观墨 Guanmo · 轻量、智能的文档阅读器";
const description = "基于 Tauri 构建，借助 AI 理解文档内容。观墨支持长文 Markdown 阅读、选区解释、高亮批注与阅读成果整理。";

export const metadata: Metadata = {
  metadataBase: new URL("https://we-used-to-be.github.io/Guanmo-site/"),
  title,
  description,
  alternates: { canonical: "./" },
  openGraph: {
    title,
    description,
    url: "./",
    siteName: "观墨 Guanmo",
    locale: "zh_CN",
    type: "website",
    images: [{ url: "/assets/guanmo-hero.png", width: 1440, height: 900, alt: "观墨 AI 辅助阅读界面" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/assets/guanmo-hero.png"],
  },
  icons: { icon: "assets/guanmo-icon.png" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
