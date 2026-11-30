import { useEffect } from "react";

// How long the couple photo takes to rise and settle after the invitation opens.
const PHOTO_SETTLE_MS = 1700;

// Fades in every [data-reveal] element as it scrolls into view.
// Elements already on screen while the photo is still rising wait for it to settle
// (so text doesn't glide over the photo); anything scrolled to later appears immediately.
export function useReveal(enabled) {
  useEffect(() => {
    if (!enabled) return;
    const openedAt = performance.now();
    const els = document.querySelectorAll("[data-reveal]");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        const wait = Math.max(0, PHOTO_SETTLE_MS - (performance.now() - openedAt));
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.style.transitionDelay = wait ? `${wait}ms` : "";
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [enabled]);
}
