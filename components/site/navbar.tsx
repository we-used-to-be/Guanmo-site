"use client";

import Image from "next/image";
import { Menu, Star, X } from "lucide-react";
import { useEffect, useState } from "react";
import { githubUrl } from "./site-links";

const githubStars = process.env.NEXT_PUBLIC_GITHUB_STARS;
const formattedStars = githubStars && /^\d+$/.test(githubStars)
  ? Number(githubStars).toLocaleString("en-US")
  : null;
const links = [
  { label: "功能", href: "#features" },
  { label: "下载", href: "#download" },
  { label: "GitHub", href: githubUrl, external: true },
];
const assetBasePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`site-nav ${scrolled ? "site-nav--scrolled" : ""}`}>
      <div className="nav-inner">
        <a className="brand" href="#top" aria-label="观墨 Guanmo 首页">
          <Image src={`${assetBasePath}/assets/guanmo-icon.png`} alt="" width={34} height={34} priority />
          <span>观墨</span>
          <small>Guanmo</small>
        </a>

        <nav className="desktop-nav" aria-label="主导航">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.external ? "_blank" : undefined}
              rel={link.external ? "noreferrer" : undefined}
            >
              {link.label}
              {link.href === githubUrl && formattedStars && <span className="nav-stars" aria-label={`${formattedStars} stars`}><Star size={13} aria-hidden="true" />{formattedStars}</span>}
            </a>
          ))}
        </nav>

        <button
          className="menu-toggle"
          type="button"
          aria-label={open ? "关闭菜单" : "打开菜单"}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={19} strokeWidth={1.7} /> : <Menu size={19} strokeWidth={1.7} />}
        </button>
      </div>

      <div className={`mobile-nav ${open ? "mobile-nav--open" : ""}`} id="mobile-nav" inert={!open}>
        {links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target={link.external ? "_blank" : undefined}
            rel={link.external ? "noreferrer" : undefined}
            onClick={() => setOpen(false)}
          >
            {link.label}
            {link.href === githubUrl && formattedStars && <span className="nav-stars" aria-label={`${formattedStars} stars`}><Star size={13} aria-hidden="true" />{formattedStars}</span>}
          </a>
        ))}
      </div>
    </header>
  );
}
