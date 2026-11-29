"use client";

import { useEffect, useRef, type ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  delay?: number;
  stagger?: boolean;
  staggerDelay?: number;
}

/**
 * Any visible pixel should count. A 0.1 threshold on a wrapper taller than
 * ~10× the viewport (Insights list, article body, services stack) never
 * intersects, so the observer never fires and CSS-hidden content stays blank.
 */
export const REVEAL_OBSERVER_OPTIONS: IntersectionObserverInit = {
  threshold: 0,
  rootMargin: "0px",
};

function elementIntersectsViewport(element: Element): boolean {
  const rect = element.getBoundingClientRect();
  const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
  return rect.bottom > 0 && rect.top < viewportHeight;
}

export function Reveal({ children, delay = 0, stagger = false, staggerDelay = 60 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    let revealed = false;
    let cancelled = false;
    const timeouts: number[] = [];

    const addVisible = (target: HTMLElement, wait: number) => {
      if (wait <= 0) {
        target.classList.add("reveal-visible");
        return;
      }
      timeouts.push(
        window.setTimeout(() => {
          target.classList.add("reveal-visible");
        }, wait)
      );
    };

    const showChildren = (animate: boolean) => {
      if (stagger) {
        const items = Array.from(element.children) as HTMLElement[];
        items.forEach((child, index) => {
          addVisible(child, animate ? delay + index * staggerDelay : 0);
        });
        return;
      }

      addVisible(element, animate ? delay : 0);
    };

    const markVisible = (animate: boolean) => {
      if (revealed) return;
      revealed = true;
      showChildren(animate);
      if (!animate) {
        element.removeAttribute("data-reveal");
      }
    };

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      markVisible(false);
      return;
    }

    if (typeof IntersectionObserver === "undefined") {
      markVisible(false);
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        markVisible(true);
        observer.disconnect();
        break;
      }
    }, REVEAL_OBSERVER_OPTIONS);

    observer.observe(element);

    const revealIfVisible = () => {
      if (cancelled || revealed) return;
      if (!elementIntersectsViewport(element)) return;
      markVisible(false);
      observer.disconnect();
    };

    // Hide off-screen content only after the observer is attached. In-view
    // content fail-opens immediately if the callback never arrives.
    const armHide = window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        if (cancelled || revealed) return;
        if (elementIntersectsViewport(element)) {
          markVisible(false);
          observer.disconnect();
          return;
        }
        element.setAttribute("data-reveal", "pending");
      });
    });

    window.addEventListener("scroll", revealIfVisible, { passive: true });
    window.addEventListener("resize", revealIfVisible);

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(armHide);
      window.removeEventListener("scroll", revealIfVisible);
      window.removeEventListener("resize", revealIfVisible);
      observer.disconnect();
      timeouts.forEach((id) => window.clearTimeout(id));
    };
  }, [delay, stagger, staggerDelay]);

  return (
    <div ref={ref} className={stagger ? "reveal-stagger-container" : "reveal"}>
      {children}
    </div>
  );
}
