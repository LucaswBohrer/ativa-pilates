"use client";

import { useEffect, useRef } from "react";

/**
 * Acabamento de superfície do conceito: textura diagonal gerada em runtime
 * sobre canvas + selo fixo de identificação do esboço.
 * Camadas de autoria documentadas no README ("Autoria e remoção").
 */

const GLYPH = "Lucas Bohrer · Esboço conceito";
const TINT = "128, 118, 100";

function paintFinish(canvas: HTMLCanvasElement) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const width = window.innerWidth;
  const height = window.innerHeight;
  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(height * dpr);
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, width, height);
  ctx.font = '700 25px "Barlow", Arial, sans-serif';
  ctx.textBaseline = "middle";

  const stepX = 620;
  const stepY = 400;
  let seed = 7;
  const jitter = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647 - 0.5;
  };

  for (let row = -1; row * stepY < height + stepY; row += 1) {
    for (let col = -1; col * stepX < width + stepX; col += 1) {
      const x = col * stepX + (row % 2 === 0 ? 0 : stepX / 2);
      const y = row * stepY;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate((-24 + jitter() * 3.2) * (Math.PI / 180));
      ctx.transform(1, jitter() * 0.045, jitter() * 0.03, 1 + jitter() * 0.05, 0, 0);
      ctx.fillStyle = `rgba(${TINT}, ${0.09 + Math.abs(jitter()) * 0.03})`;
      ctx.fillText(GLYPH, jitter() * 14, jitter() * 10);
      ctx.restore();
    }
  }
}

export default function SurfaceFinish() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    paintFinish(canvas);
    let timer: number | undefined;
    const onResize = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => paintFinish(canvas), 160);
    };
    window.addEventListener("resize", onResize);

    console.log(
      "%c↗ ATIVA Pilates — site conceito%c\nAutoria: Lucas Bohrer · Esboço de prospecção, uso comercial somente mediante contrato.",
      "font-size:15px;font-weight:700;color:#d92323",
      "font-size:12px;color:#5b6577",
    );

    return () => {
      window.removeEventListener("resize", onResize);
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[70]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed bottom-4 left-4 z-[80] flex -rotate-2 items-center gap-2 border-2 border-[#f6f1e7] bg-[#530d0d]/92 px-3.5 py-2 font-mono text-[9px] font-bold uppercase tracking-[0.16em] sm:text-[10px] sm:tracking-[0.2em] text-[#f6f1e7] shadow-[4px_4px_0_0_rgba(42,11,11,.45)]"
      >
        <span className="size-1.5 bg-[#2762f2]" />
        Esboço conceito · Lucas Bohrer
      </div>
    </>
  );
}
