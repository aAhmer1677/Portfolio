"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export default function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const motionEnabled = reducedMotion === false && "IntersectionObserver" in window;
    root.dataset.motion = motionEnabled ? "enabled" : "reduced";

    let observer: IntersectionObserver | null = null;
    let mutationObserver: MutationObserver | null = null;
    const selector = ".reveal-on-scroll:not(.is-visible)";
    if (!motionEnabled) {
      document.querySelectorAll(selector).forEach((element) => {
        element.classList.add("is-visible");
      });
    } else {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer?.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -36px 0px" },
      );

      const observeReveals = (node: Node) => {
        if (!(node instanceof Element)) return;
        if (node.matches(selector)) observer?.observe(node);
        node.querySelectorAll(selector).forEach((element) => {
          observer?.observe(element);
        });
      };

      document.querySelectorAll(selector).forEach((element) => {
        observer?.observe(element);
      });
      mutationObserver = new MutationObserver((records) => {
        records.forEach((record) => {
          record.addedNodes.forEach(observeReveals);
        });
      });
      mutationObserver.observe(document.body, { childList: true, subtree: true });
    }

    const hero = document.querySelector<HTMLElement>(".hero");
    let animationFrame = 0;
    const updateParallax = () => {
      animationFrame = 0;
      if (!hero || !motionEnabled) return;

      const progress = Math.min(
        1,
        Math.max(
          0,
          -hero.getBoundingClientRect().top / Math.max(hero.offsetHeight, 1),
        ),
      );
      hero.style.setProperty("--hero-parallax-art", `${progress * 54}px`);
      hero.style.setProperty("--hero-parallax-glow", `${progress * 26}px`);
    };
    const scheduleParallax = () => {
      if (!animationFrame) {
        animationFrame = window.requestAnimationFrame(updateParallax);
      }
    };

    if (hero && motionEnabled) {
      window.addEventListener("scroll", scheduleParallax, { passive: true });
      window.addEventListener("resize", scheduleParallax);
      scheduleParallax();
    }

    return () => {
      observer?.disconnect();
      mutationObserver?.disconnect();
      window.removeEventListener("scroll", scheduleParallax);
      window.removeEventListener("resize", scheduleParallax);
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
      hero?.style.removeProperty("--hero-parallax-art");
      hero?.style.removeProperty("--hero-parallax-glow");
    };
  }, [pathname]);

  return null;
}
