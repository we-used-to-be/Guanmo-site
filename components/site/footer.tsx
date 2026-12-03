import { ArrowDownToLine } from "lucide-react";
import { latestRelease } from "./latest-release";
import { guideUrl, releasesUrl } from "./site-links";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-cta" id="download">
        <h2>下载观墨</h2>
        <p>Windows x64{latestRelease ? ` · v${latestRelease.version}` : ""} · MIT 开源</p>
        <div className="hero-actions">
          <a className="button button--primary" href={latestRelease?.installerUrl ?? releasesUrl} target="_blank" rel="noreferrer">
            <ArrowDownToLine size={16} strokeWidth={1.8} />
            {latestRelease?.installerUrl ? "下载 .exe 安装包" : "前往 GitHub 下载"}
          </a>
          {latestRelease?.portableUrl && (
            <a className="button button--secondary" href={latestRelease.portableUrl} target="_blank" rel="noreferrer">
              下载便携版 .zip
            </a>
          )}
        </div>
        <div className="footer-links">
          {latestRelease?.msiUrl && (
            <a href={latestRelease.msiUrl} target="_blank" rel="noreferrer">.msi 安装包</a>
          )}
          <a href={latestRelease?.notesUrl ?? releasesUrl} target="_blank" rel="noreferrer">更新说明</a>
          <a href={guideUrl} target="_blank" rel="noreferrer">使用手册</a>
        </div>
      </div>
      <div className="footer-meta">
        <span>观墨 Guanmo · Open Source</span>
        <span>MIT License · GitHub</span>
      </div>
    </footer>
  );
}
