"use client";

import { useEffect } from "react";
import { gsap, motion, ScrollTrigger } from "@/lib/motion";

/**
 * Page-level motion, kept as quiet as the reference site:
 * the hero fades in on load, and anything marked data-fade fades in
 * (opacity only, no movement) as it scrolls into view.
 */
export default function Animations() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-hero]", { opacity: 0, duration: 0.6, ease: "power1.out" });

      gsap.utils.toArray<HTMLElement>("[data-fade]").forEach((el) => {
        gsap.from(el, {
          opacity: 0,
          duration: motion.fadeDuration,
          ease: "power1.out",
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
        });
      });
    });

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh);

    return () => {
      window.removeEventListener("load", refresh);
      ctx.revert();
    };
  }, []);

  return null;
}
