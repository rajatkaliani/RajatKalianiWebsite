"use client";

import { useEffect } from "react";
import { agCss } from "./agTheme";

// Shared client-side atmosphere: scroll-reveal, hero parallax, and magnetic
// pull on primary actions. Queries the whole document so any page under the
// route can just drop <AgFx /> in and mark elements with data-* attributes.
export function AgFx() {
  useEffect(() => {
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const revealEls = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]")
    );

    if (reduce) {
      revealEls.forEach((el) => el.classList.add("in"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.16, rootMargin: "0px 0px -6% 0px" }
    );
    revealEls.forEach((el) => io.observe(el));

    const parallax = Array.from(
      document.querySelectorAll<HTMLElement>("[data-parallax]")
    );
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        parallax.forEach((el) => {
          const speed = Number(el.dataset.parallax) || 0.2;
          el.style.transform = `translate3d(0, ${y * speed}px, 0)`;
        });
        ticking = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    const magnets = Array.from(
      document.querySelectorAll<HTMLElement>("[data-magnetic]")
    );
    const cleanups: Array<() => void> = [];
    magnets.forEach((el) => {
      const move = (ev: MouseEvent) => {
        const r = el.getBoundingClientRect();
        const mx = ev.clientX - (r.left + r.width / 2);
        const my = ev.clientY - (r.top + r.height / 2);
        el.style.transform = `translate3d(${mx * 0.18}px, ${my * 0.28}px, 0)`;
      };
      const reset = () => {
        el.style.transform = "translate3d(0,0,0)";
      };
      el.addEventListener("mousemove", move);
      el.addEventListener("mouseleave", reset);
      cleanups.push(() => {
        el.removeEventListener("mousemove", move);
        el.removeEventListener("mouseleave", reset);
      });
    });

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      cleanups.forEach((c) => c());
    };
  }, []);

  return <style>{agCss}</style>;
}
