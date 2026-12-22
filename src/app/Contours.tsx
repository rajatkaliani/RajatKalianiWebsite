"use client";

import { useEffect, useRef } from "react";

const CELL = 14;
const SCALE = 1 / 400;
const STEP = 0.1;
const HILL = 0.5;
const RADIUS = 150;

// Seeded 3D gradient noise, so the terrain is the same on every visit.
function makeNoise(seed: number) {
  const perm = new Uint8Array(512);
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 256; i++) perm[i] = i;
  for (let i = 255; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [perm[i], perm[j]] = [perm[j], perm[i]];
  }
  perm.copyWithin(256, 0, 256);

  const fade = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);
  const mix = (a: number, b: number, t: number) => a + (b - a) * t;
  const grad = (hash: number, x: number, y: number, z: number) => {
    const h = hash & 15;
    const u = h < 8 ? x : y;
    const v = h < 4 ? y : h === 12 || h === 14 ? x : z;
    return (h & 1 ? -u : u) + (h & 2 ? -v : v);
  };

  return (px: number, py: number, pz: number) => {
    const fx = Math.floor(px), fy = Math.floor(py), fz = Math.floor(pz);
    const X = fx & 255, Y = fy & 255, Z = fz & 255;
    const x = px - fx, y = py - fy, z = pz - fz;
    const u = fade(x), v = fade(y), w = fade(z);
    const A = perm[X] + Y, B = perm[X + 1] + Y;
    const AA = perm[A] + Z, AB = perm[A + 1] + Z;
    const BA = perm[B] + Z, BB = perm[B + 1] + Z;
    return mix(
      mix(
        mix(grad(perm[AA], x, y, z), grad(perm[BA], x - 1, y, z), u),
        mix(grad(perm[AB], x, y - 1, z), grad(perm[BB], x - 1, y - 1, z), u),
        v,
      ),
      mix(
        mix(grad(perm[AA + 1], x, y, z - 1), grad(perm[BA + 1], x - 1, y, z - 1), u),
        mix(grad(perm[AB + 1], x, y - 1, z - 1), grad(perm[BB + 1], x - 1, y - 1, z - 1), u),
        v,
      ),
      w,
    );
  };
}

// Live trail-map lines: slowly shifting terrain that rises into a hill under the
// cursor. CSS shows the still contours.svg for reduced motion or no JavaScript.
export function Contours() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const noise = makeNoise(7);
    const mouse = { x: 0, y: 0, tx: 0, ty: 0, lift: 0, on: false };
    let width = 0, height = 0, cols = 0, rows = 0;
    let field = new Float32Array(0);
    let frame = 0, last = 0, clock = 0, lastScroll = -1;

    const draw = () => {
      // The terrain scrolls a little slower than the page, which gives it depth.
      const scroll = window.scrollY * 0.65;
      const z = clock * 0.035;
      for (let r = 0, i = 0; r < rows; r++) {
        const py = r * CELL, ny = (py + scroll) * SCALE;
        for (let c = 0; c < cols; c++, i++) {
          const px = c * CELL, nx = px * SCALE;
          let h = noise(nx, ny, z) + 0.3 * noise(nx * 2.1 + 9, ny * 2.1, z * 1.4 + 5);
          if (mouse.lift > 0.01) {
            const dx = px - mouse.x, dy = py - mouse.y;
            h += HILL * mouse.lift * Math.exp(-(dx * dx + dy * dy) / (RADIUS * RADIUS));
          }
          field[i] = h;
        }
      }

      // Marching squares: join the points where each level crosses a cell's edges.
      const thin = new Path2D(), bold = new Path2D();
      const pt = new Float32Array(8);
      for (let r = 0; r < rows - 1; r++) {
        for (let c = 0; c < cols - 1; c++) {
          const i = r * cols + c, x = c * CELL, y = r * CELL;
          const a = field[i], b = field[i + 1], d = field[i + cols], e = field[i + cols + 1];
          const top = Math.floor(Math.max(a, b, d, e) / STEP);
          for (let k = Math.ceil(Math.min(a, b, d, e) / STEP); k <= top; k++) {
            const L = k * STEP;
            let n = 0;
            if (a > L !== b > L) { pt[n++] = x + (CELL * (L - a)) / (b - a); pt[n++] = y; }
            if (b > L !== e > L) { pt[n++] = x + CELL; pt[n++] = y + (CELL * (L - b)) / (e - b); }
            if (d > L !== e > L) { pt[n++] = x + (CELL * (L - d)) / (e - d); pt[n++] = y + CELL; }
            if (a > L !== d > L) { pt[n++] = x; pt[n++] = y + (CELL * (L - a)) / (d - a); }
            const path = k % 4 === 0 ? bold : thin;
            for (let p = 0; p + 3 < n; p += 4) {
              path.moveTo(pt[p], pt[p + 1]);
              path.lineTo(pt[p + 2], pt[p + 3]);
            }
          }
        }
      }

      ctx.clearRect(0, 0, width, height);
      ctx.lineCap = "round";
      ctx.strokeStyle = "rgb(122 92 51 / 0.36)";
      ctx.lineWidth = 1;
      ctx.stroke(thin);
      ctx.strokeStyle = "rgb(122 92 51 / 0.6)";
      ctx.lineWidth = 1.5;
      ctx.stroke(bold);
    };

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      cols = Math.ceil(width / CELL) + 1;
      rows = Math.ceil(height / CELL) + 1;
      field = new Float32Array(cols * rows);
      draw();
    };

    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      if (now - last < 30 && window.scrollY === lastScroll) return;
      const dt = Math.min((now - last) / 1000, 0.1);
      last = now;
      lastScroll = window.scrollY;
      if (document.querySelector(".game")) return;
      clock += dt;
      const follow = 1 - Math.exp(-dt * 7);
      mouse.x += (mouse.tx - mouse.x) * follow;
      mouse.y += (mouse.ty - mouse.y) * follow;
      mouse.lift += ((mouse.on ? 1 : 0) - mouse.lift) * (1 - Math.exp(-dt * 3));
      draw();
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      mouse.tx = e.clientX;
      mouse.ty = e.clientY;
      if (mouse.lift < 0.02) {
        mouse.x = mouse.tx;
        mouse.y = mouse.ty;
      }
      mouse.on = true;
    };
    const onLeave = () => {
      mouse.on = false;
    };

    const sizer = new ResizeObserver(resize);
    const stop = () => {
      cancelAnimationFrame(frame);
      sizer.disconnect();
      document.body.classList.remove("live-contours");
    };
    const setMotion = () => {
      stop();
      if (still.matches) return;
      document.body.classList.add("live-contours");
      sizer.observe(canvas);
      frame = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    still.addEventListener("change", setMotion);
    setMotion();
    return () => {
      stop();
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      still.removeEventListener("change", setMotion);
    };
  }, []);

  return <canvas ref={canvasRef} className="contours" aria-hidden="true" />;
}
