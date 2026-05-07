"use client";
import React, { useEffect, useRef, useState } from 'react';
import { getPerformanceHints } from '@/lib/performance';

export default function Particles() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const hints = getPerformanceHints();
    // disable on low-end devices or when user prefers reduced motion / save-data
    if (hints.reducedMotion || hints.saveData || hints.isLowEndDevice || hints.slowConnection) {
      setEnabled(false);
      return;
    }
    setEnabled(true);

    const canvas = canvasRef.current as HTMLCanvasElement;
    if (!canvas) return;
    const ctx = canvas.getContext('2d') as CanvasRenderingContext2D;
    if (!ctx) return;

    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);
    const particles: { x: number; y: number; vx: number; vy: number; r: number }[] = [];
    // scale particle count with viewport but cap it for performance
    const area = w * h;
    const baseCount = Math.floor(area / 120000);
    const count = Math.min(80, Math.max(12, baseCount));

    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.6 + 0.3,
      });
    }

    let raf = 0;

    function resize() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    }

    function draw() {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = 'rgba(99,102,241,0.06)';
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = w;
        if (p.x > w) p.x = 0;
        if (p.y < 0) p.y = h;
        if (p.y > h) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    }

    window.addEventListener('resize', resize);
    draw();
    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(raf);
    };
  }, []);

  if (!enabled) return null;
  return <canvas ref={canvasRef} className="fixed inset-0 -z-20 pointer-events-none" />;
}
