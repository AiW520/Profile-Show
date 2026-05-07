"use client";
import React, { useEffect, useRef, useState } from 'react';
import { getPerformanceHints } from '@/lib/performance';

const images = ['/Static/壁纸2.png', '/Static/壁纸1.png', '/Static/14.png'];

export default function PseudoDynamicBackground() {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const [index, setIndex] = useState(0);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const hints = getPerformanceHints();
    if (hints.reducedMotion || hints.saveData || hints.isLowEndDevice || hints.slowConnection) setReduced(true);

    const interval = hints.isLowEndDevice ? 15000 : 7000;
    const t = setInterval(() => setIndex((i) => (i + 1) % images.length), interval);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;
    const hints = getPerformanceHints();
    if (hints.reducedMotion || hints.isLowEndDevice || hints.saveData) return; // skip rAF loop on low-end/reduced motion

    let raf = 0;
    const start = performance.now();

    function loop(now: number) {
      const t = (now - start) / 1000;
      const scale = 1 + Math.sin(t * 0.05) * 0.0025 + Math.cos(t * 0.03) * 0.0015;
      const tx = Math.sin(t * 0.07) * 6;
      const ty = Math.cos(t * 0.06) * 4;
      // 减弱动态模糊强度以保持内容可读性
      const blur = 3 + Math.sin(t * 0.02) * 1; // px
      el.style.transform = `translate3d(${tx}px, ${ty}px, 0) scale(${scale})`;
      el.style.filter = `blur(${blur}px) saturate(1.03)`;
      raf = requestAnimationFrame(loop);
    }

    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div className="pseudo-dynamic fixed inset-0 -z-40 pointer-events-none" ref={wrapperRef} aria-hidden>
      {images.map((src, i) => (
        <div
          key={src}
          className={`bg-image absolute inset-0 transition-opacity duration-[1200ms] ${i === index ? 'opacity-100 scale-100' : 'opacity-0 scale-105'}`}
          style={{ backgroundImage: `url(${src})`, backgroundSize: 'cover', backgroundPosition: 'center', willChange: reduced ? 'auto' : 'transform, filter' }}
        />
      ))}
      {!reduced && <div className="bg-dynamic-overlay absolute inset-0 pointer-events-none" />}
    </div>
  );
}
