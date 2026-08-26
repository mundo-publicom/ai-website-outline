"use client";

import { useCallback, useEffect, useRef } from "react";
import { useTheme } from "next-themes";
import { useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

type Dot = {
  x: number;
  y: number;
  targetOpacity: number;
  currentOpacity: number;
  opacitySpeed: number;
  currentRadius: number;
};

const DOT_SPACING = 26;
const BASE_OPACITY_MIN = 0.16;
const BASE_OPACITY_MAX = 0.32;
const BASE_RADIUS = 1;
const INTERACTION_RADIUS = 150;
const INTERACTION_RADIUS_SQ = INTERACTION_RADIUS * INTERACTION_RADIUS;
const OPACITY_BOOST = 0.55;
const RADIUS_BOOST = 2.2;
const GRID_CELL_SIZE = Math.max(50, Math.floor(INTERACTION_RADIUS / 1.5));

/**
 * A field of dots that brightens and swells around the cursor.
 *
 * The colour comes from the `--dot-rgb` custom property rather than a literal,
 * so the same canvas reads as ink on paper in light mode and as a faint glow in
 * dark mode. Dots are bucketed into a coarse grid so each frame only inspects
 * the handful of dots near the pointer instead of all of them.
 */
export function DotField({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const frameRef = useRef<number | null>(null);
  const dotsRef = useRef<Dot[]>([]);
  const gridRef = useRef<Record<string, number[]>>({});
  const sizeRef = useRef({ width: 0, height: 0 });
  const pointerRef = useRef<{ x: number | null; y: number | null }>({
    x: null,
    y: null,
  });
  const colorRef = useRef("120, 120, 120");

  const { resolvedTheme } = useTheme();
  const reducedMotion = useReducedMotion();

  const readColor = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const value = getComputedStyle(canvas).getPropertyValue("--dot-rgb").trim();
    if (value) colorRef.current = value.replace(/\s+/g, ", ");
  }, []);

  const createDots = useCallback(() => {
    const { width, height } = sizeRef.current;
    if (width === 0 || height === 0) return;

    const dots: Dot[] = [];
    const grid: Record<string, number[]> = {};
    const columns = Math.ceil(width / DOT_SPACING);
    const rows = Math.ceil(height / DOT_SPACING);

    for (let i = 0; i < columns; i++) {
      for (let j = 0; j < rows; j++) {
        const x = i * DOT_SPACING + DOT_SPACING / 2;
        const y = j * DOT_SPACING + DOT_SPACING / 2;
        const cellKey = `${Math.floor(x / GRID_CELL_SIZE)}_${Math.floor(
          y / GRID_CELL_SIZE,
        )}`;

        (grid[cellKey] ??= []).push(dots.length);

        const opacity =
          Math.random() * (BASE_OPACITY_MAX - BASE_OPACITY_MIN) + BASE_OPACITY_MIN;
        dots.push({
          x,
          y,
          targetOpacity: opacity,
          currentOpacity: opacity,
          opacitySpeed: Math.random() * 0.005 + 0.002,
          currentRadius: BASE_RADIUS,
        });
      }
    }

    dotsRef.current = dots;
    gridRef.current = grid;
  }, []);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    const { width, height } = sizeRef.current;
    if (!ctx || width === 0 || height === 0) return;

    const dots = dotsRef.current;
    const grid = gridRef.current;
    const { x: pointerX, y: pointerY } = pointerRef.current;

    ctx.clearRect(0, 0, width, height);

    // Only the dots in cells near the pointer can be affected by it.
    const active = new Set<number>();
    if (pointerX !== null && pointerY !== null) {
      const cellX = Math.floor(pointerX / GRID_CELL_SIZE);
      const cellY = Math.floor(pointerY / GRID_CELL_SIZE);
      const reach = Math.ceil(INTERACTION_RADIUS / GRID_CELL_SIZE);
      for (let i = -reach; i <= reach; i++) {
        for (let j = -reach; j <= reach; j++) {
          const cell = grid[`${cellX + i}_${cellY + j}`];
          if (cell) for (const index of cell) active.add(index);
        }
      }
    }

    const color = colorRef.current;

    dots.forEach((dot, index) => {
      if (!reducedMotion) {
        dot.currentOpacity += dot.opacitySpeed;
        if (
          dot.currentOpacity >= dot.targetOpacity ||
          dot.currentOpacity <= BASE_OPACITY_MIN
        ) {
          dot.opacitySpeed = -dot.opacitySpeed;
          dot.currentOpacity = Math.max(
            BASE_OPACITY_MIN,
            Math.min(dot.currentOpacity, BASE_OPACITY_MAX),
          );
          dot.targetOpacity =
            Math.random() * (BASE_OPACITY_MAX - BASE_OPACITY_MIN) + BASE_OPACITY_MIN;
        }
      }

      let interaction = 0;
      if (pointerX !== null && pointerY !== null && active.has(index)) {
        const dx = dot.x - pointerX;
        const dy = dot.y - pointerY;
        const distanceSq = dx * dx + dy * dy;
        if (distanceSq < INTERACTION_RADIUS_SQ) {
          const falloff = 1 - Math.sqrt(distanceSq) / INTERACTION_RADIUS;
          interaction = falloff * falloff;
        }
      }

      const opacity = Math.min(1, dot.currentOpacity + interaction * OPACITY_BOOST);
      dot.currentRadius = BASE_RADIUS + interaction * RADIUS_BOOST;

      ctx.beginPath();
      ctx.fillStyle = `rgba(${color}, ${opacity.toFixed(3)})`;
      ctx.arc(dot.x, dot.y, dot.currentRadius, 0, Math.PI * 2);
      ctx.fill();
    });
  }, [reducedMotion]);

  const resize = useCallback(() => {
    const canvas = canvasRef.current;
    const container = canvas?.parentElement;
    if (!canvas || !container) return;

    const width = container.clientWidth;
    const height = container.clientHeight;
    if (sizeRef.current.width === width && sizeRef.current.height === height) return;

    // Back the canvas at device resolution so the dots stay crisp, then work
    // in CSS pixels for everything else.
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(width * ratio);
    canvas.height = Math.floor(height * ratio);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    canvas.getContext("2d")?.setTransform(ratio, 0, 0, ratio, 0, 0);

    sizeRef.current = { width, height };
    createDots();
  }, [createDots]);

  useEffect(() => {
    readColor();
    resize();

    const container = canvasRef.current?.parentElement;
    const observer = container ? new ResizeObserver(() => resize()) : null;
    if (container && observer) observer.observe(container);

    function handlePointerMove(event: PointerEvent) {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      pointerRef.current = {
        x: event.clientX - rect.left,
        y: event.clientY - rect.top,
      };
    }

    function handlePointerLeave() {
      pointerRef.current = { x: null, y: null };
    }

    // A still field is the honest reading of "reduce motion": the dots are
    // drawn once and never idle-pulse or chase the cursor.
    if (reducedMotion) {
      draw();
    } else {
      window.addEventListener("pointermove", handlePointerMove, { passive: true });
      document.documentElement.addEventListener("pointerleave", handlePointerLeave);

      const loop = () => {
        draw();
        frameRef.current = requestAnimationFrame(loop);
      };
      frameRef.current = requestAnimationFrame(loop);
    }

    return () => {
      observer?.disconnect();
      window.removeEventListener("pointermove", handlePointerMove);
      document.documentElement.removeEventListener("pointerleave", handlePointerLeave);
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, [draw, resize, readColor, reducedMotion]);

  // Repaint in the new ink as soon as the theme flips.
  useEffect(() => {
    readColor();
    if (reducedMotion) draw();
  }, [resolvedTheme, readColor, draw, reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className={cn("pointer-events-none absolute inset-0", className)}
    />
  );
}
