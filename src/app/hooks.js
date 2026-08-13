"use client";
import { useEffect, useRef } from "react";

export function useScrollReveal(dependency = null) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const revealEls = el.querySelectorAll(".reveal");
    el.classList.add("reveal-ready");

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      revealEls.forEach((child) => child.classList.add("active"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -32px 0px" }
    );

    revealEls.forEach((child) => observer.observe(child));

    return () => observer.disconnect();
  }, [dependency]);

  return ref;
}

