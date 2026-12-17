"use client";

import { useEffect, useRef } from "react";
import { useMotionValue, useReducedMotion, useSpring } from "motion/react";

const GRID_STEP = 16;
const INFLUENCE_RADIUS = 190;
const BASE_RADIUS = 0.75;
const MAX_RADIUS = 2.9;

export function HyperCardCursorBg() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const rawX = useMotionValue(-999);
  const rawY = useMotionValue(-999);

  const springX = useSpring(rawX, { stiffness: 220, damping: 26, mass: 0.35 });
  const springY = useSpring(rawY, { stiffness: 220, damping: 26, mass: 0.35 });

  useEffect(() => {
    if (prefersReducedMotion) return;
    if (
      typeof window === "undefined" ||
      !window.matchMedia("(pointer: fine)").matches
    ) {
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let isActive = false;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawFrame();
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      const cx = springX.get();
      const cy = springY.get();
      const hasCursor = isActive && cx > -INFLUENCE_RADIUS && cy > -INFLUENCE_RADIUS;

      // Subtle parallax offset driven by cursor position
      const shiftX = hasCursor ? ((cx - width / 2) / Math.max(width, 1)) * -10 : 0;
      const shiftY = hasCursor ? ((cy - height / 2) / Math.max(height, 1)) * -10 : 0;

      const cols = Math.ceil(width / GRID_STEP) + 2;
      const rows = Math.ceil(height / GRID_STEP) + 2;

      for (let row = -1; row < rows; row++) {
        const baseY = row * GRID_STEP + shiftY;
        for (let col = -1; col < cols; col++) {
          const baseX = col * GRID_STEP + shiftX;

          if (!hasCursor) {
            ctx.fillStyle = "rgba(0, 0, 0, 0.22)";
            ctx.beginPath();
            ctx.arc(baseX, baseY, BASE_RADIUS, 0, Math.PI * 2);
            ctx.fill();
            continue;
          }

          const dx = baseX - cx;
          const dy = baseY - cy;
          const dist = Math.hypot(dx, dy);

          if (dist < INFLUENCE_RADIUS) {
            const t = 1 - dist / INFLUENCE_RADIUS;
            const eased = t * t * (3 - 2 * t);
            const radius = BASE_RADIUS + (MAX_RADIUS - BASE_RADIUS) * eased;
            const push = eased * 4;
            const px = dist > 0.001 ? baseX + (dx / dist) * push : baseX;
            const py = dist > 0.001 ? baseY + (dy / dist) * push : baseY;

            ctx.fillStyle = `rgba(0, 0, 0, ${0.22 + 0.72 * eased})`;
            ctx.beginPath();
            ctx.arc(px, py, radius, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.fillStyle = "rgba(0, 0, 0, 0.22)";
            ctx.beginPath();
            ctx.arc(baseX, baseY, BASE_RADIUS, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
    };

    const scheduleDraw = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        drawFrame();
      });
    };

    resize();

    const unsubX = springX.on("change", scheduleDraw);
    const unsubY = springY.on("change", scheduleDraw);

    const handleMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      isActive = true;
      rawX.set(event.clientX);
      rawY.set(event.clientY);
      scheduleDraw();
    };

    const handleLeave = () => {
      isActive = false;
      rawX.set(-999);
      rawY.set(-999);
      scheduleDraw();
    };

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      unsubX();
      unsubY();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, [prefersReducedMotion, rawX, rawY, springX, springY]);

  if (prefersReducedMotion) {
    return null;
  }

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
}
