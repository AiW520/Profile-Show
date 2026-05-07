"use client";
import React, { useEffect, useRef } from 'react';
import { getPerformanceHints } from '../../lib/performance';

export default function PointerTrail() {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const hints = getPerformanceHints();
    if (hints.reducedMotion || hints.saveData || hints.isLowEndDevice || hints.slowConnection) return;

    const el = ref.current as HTMLDivElement;
    if (!el) return;

    let scheduled = false;
    let lastX = 0;
    let lastY = 0;

    function createDot(x: number, y: number) {
      const dot = document.createElement('div');
      const size = 14;
      dot.className = 'trail-dot';
      dot.style.width = `${size}px`;
      dot.style.height = `${size}px`;
      dot.style.left = `${x - size / 2}px`;
      dot.style.top = `${y - size / 2}px`;
      dot.style.position = 'absolute';
      dot.style.pointerEvents = 'none';
      dot.style.borderRadius = '9999px';
      dot.style.background = 'radial-gradient(circle at 30% 30%, rgba(99,102,241,0.95), rgba(6,182,212,0.85))';
      dot.style.opacity = '1';
      dot.style.transform = 'translateZ(0)';
      dot.style.transition = 'transform 700ms cubic-bezier(.2,.8,.2,1), opacity 700ms ease';
      el.appendChild(dot);

      requestAnimationFrame(() => {
        dot.style.transform = 'translateY(-18px) scale(1.6)';
        dot.style.opacity = '0';
      });

      setTimeout(() => {
        try { dot.remove(); } catch (e) {}
      }, 800);
    }

    function handle(e: PointerEvent) {
      lastX = e.clientX;
      lastY = e.clientY;
      if (scheduled) return;
      scheduled = true;
      requestAnimationFrame(() => {
        scheduled = false;
        createDot(lastX, lastY);
      });
    }

    window.addEventListener('pointermove', handle, { passive: true });
    return () => window.removeEventListener('pointermove', handle);
  }, []);

  return <div ref={ref} className="pointer-trail-container fixed inset-0 pointer-events-none" />;
}
