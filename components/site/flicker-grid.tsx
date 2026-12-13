"use client";

import { useEffect, useRef } from "react";

const SQUARE = 4;
const GAP = 6;
const MAX_OPACITY = 0.3;
const FLICKER_CHANCE = 0.3;

/** A field of small squares that slowly flicker; drawn on a canvas and faded out downwards. */
export function FlickerGrid({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let cols = 0;
    let rows = 0;
    let cells = new Float32Array(0);
    let frame = 0;
    let last = 0;
    let visible = true;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      const { width, height } = canvas.getBoundingClientRect();
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(width / (SQUARE + GAP));
      rows = Math.ceil(height / (SQUARE + GAP));
      cells = new Float32Array(cols * rows).map(() => Math.random() * MAX_OPACITY);
    };

    const draw = () => {
      const { width, height } = canvas.getBoundingClientRect();
      ctx.clearRect(0, 0, width, height);
      const color = getComputedStyle(canvas).color;
      ctx.fillStyle = color;
      for (let x = 0; x < cols; x++) {
        for (let y = 0; y < rows; y++) {
          ctx.globalAlpha = cells[x * rows + y];
          ctx.fillRect(x * (SQUARE + GAP), y * (SQUARE + GAP), SQUARE, SQUARE);
        }
      }
      ctx.globalAlpha = 1;
    };

    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      if (!visible || now - last < 80) return;
      const dt = (now - last) / 1000;
      last = now;
      for (let i = 0; i < cells.length; i++) {
        if (Math.random() < FLICKER_CHANCE * dt) cells[i] = Math.random() * MAX_OPACITY;
      }
      draw();
    };

    resize();
    draw();
    if (!reduced) frame = requestAnimationFrame(tick);

    const ro = new ResizeObserver(() => {
      resize();
      draw();
    });
    ro.observe(canvas);
    const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
    io.observe(canvas);

    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden className={`pointer-events-none size-full text-subtle ${className ?? ""}`} />;
}
