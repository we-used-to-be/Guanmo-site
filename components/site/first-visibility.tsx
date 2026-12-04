"use client";

import { useEffect } from "react";

export function FirstVisibility() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const elements = document.querySelectorAll<HTMLElement>(".hero-copy, .hero-product-frame, .section-heading, .virtual-demo, .fullscreen-demo, .screenshot-sequence, .feature-cards-heading, .feature-rail, .promo-video-frame, .faq-list, .footer-cta");
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.remove("reveal-wait");
        entry.target.classList.add("reveal-visible");
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.08 });
    elements.forEach((element) => {
      element.classList.add("reveal-wait");
      observer.observe(element);
    });
    return () => {
      observer.disconnect();
      elements.forEach((element) => element.classList.remove("reveal-wait", "reveal-visible"));
    };
  }, []);
  return null;
}
