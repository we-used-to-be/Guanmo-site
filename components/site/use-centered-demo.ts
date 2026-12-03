"use client";

import { useEffect, useState, type RefObject } from "react";

export function useCenteredDemo(ref: RefObject<HTMLElement | null>) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    let observer: IntersectionObserver;
    const observe = () => {
      observer?.disconnect();
      const margin = Math.round(window.innerHeight * 0.35);
      observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { rootMargin: `-${margin}px 0px -${margin}px 0px` });
      observer.observe(element);
    };
    observe();
    window.addEventListener("resize", observe);
    return () => { observer.disconnect(); window.removeEventListener("resize", observe); };
  }, [ref]);
  return visible;
}
