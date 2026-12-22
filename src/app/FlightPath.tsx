"use client";

import { useEffect, useRef } from "react";

// A drone in the right margin. It follows a dashed route down the page as you
// scroll and ends at the drone photo. Hidden by CSS when there is no margin.
export function FlightPath() {
  const svgRef = useRef<SVGSVGElement>(null);
  const routeRef = useRef<SVGPathElement>(null);
  const droneRef = useRef<SVGGElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    const route = routeRef.current;
    const drone = droneRef.current;
    const photo = document.querySelector<HTMLElement>("main figure img");
    if (!svg || !route || !drone || !photo) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let length = 0;

    const move = () => {
      frame = 0;
      if (!length) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const t = still.matches || max <= 0 ? 1 : Math.min(1, Math.max(0, window.scrollY / max));
      const at = length * t;
      const p = route.getPointAtLength(at);
      const a = route.getPointAtLength(Math.max(0, at - 2));
      const b = route.getPointAtLength(Math.min(length, at + 2));
      const angle = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI - 90;
      drone.setAttribute("transform", `translate(${p.x} ${p.y}) rotate(${angle})`);
    };

    const layout = () => {
      const box = svg.getBoundingClientRect();
      length = 0;
      if (!box.width) return;
      const img = photo.getBoundingClientRect();
      const w = box.width;
      const start = 60;
      const endX = img.right - box.left + 26;
      const endY = img.top - box.top + img.height * 0.4;
      const legs = Math.max(3, Math.round((endY - start) / 520));
      const step = (endY - start) / legs;
      let d = `M${w * 0.62} ${start}`;
      let x = w * 0.62;
      for (let i = 1; i <= legs; i++) {
        const y0 = start + step * (i - 1);
        const y1 = start + step * i;
        const nx = i === legs ? endX : w * (i % 2 ? 0.3 : 0.78);
        d += ` C${x} ${y0 + step * 0.5} ${nx} ${y1 - step * 0.5} ${nx} ${y1}`;
        x = nx;
      }
      route.setAttribute("d", d);
      length = route.getTotalLength();
      move();
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(move);
    };
    const watcher = new ResizeObserver(layout);
    watcher.observe(document.body);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      watcher.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <svg ref={svgRef} className="flight" aria-hidden="true">
      <path ref={routeRef} className="route" />
      <g ref={droneRef}>
        <path d="M-13 -13 13 13M13 -13-13 13" />
        <circle cx="-15" cy="-15" r="8" />
        <circle cx="15" cy="-15" r="8" />
        <circle cx="-15" cy="15" r="8" />
        <circle cx="15" cy="15" r="8" />
        <rect x="-6" y="-9" width="12" height="18" rx="4" className="body" />
        <circle cx="0" cy="12" r="2.5" className="body" />
      </g>
    </svg>
  );
}
