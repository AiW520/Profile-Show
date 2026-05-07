'use client';
import React, { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import { getPerformanceHints } from '@/lib/performance';

const LazyLightTrail = dynamic(() => import('../hero/LightTrailLayer'), { ssr: false });

export default function FeaturedExperience() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);
  const hints = typeof window !== 'undefined' ? getPerformanceHints() : { isLowEndDevice: false, saveData: false, slowConnection: false };

  useEffect(() => {
    if (!containerRef.current) return;
    if (hints.isLowEndDevice || hints.saveData || hints.slowConnection) return;
    const obs = new IntersectionObserver((ents) => {
      ents.forEach((e) => {
        if (e.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      });
    }, { threshold: 0.4 });
    obs.observe(containerRef.current);
    return () => obs.disconnect();
  }, [containerRef.current]);

  return (
    <section className="min-h-screen relative flex items-center justify-center">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2 }}>
        <div ref={containerRef} className="w-[90vw] h-[60vh] glass rounded-xl overflow-hidden">
          {!visible && <img src="/media/dynamic/hero-poster.jpg" className="w-full h-full object-cover" alt="hero poster" />}
          {visible && (
            <video className="w-full h-full object-cover" controls playsInline preload="metadata">
              <source src="/media/dynamic/hero-720p.webm" type="video/webm" />
              <source src="/media/dynamic/hero-720p.mp4" type="video/mp4" />
            </video>
          )}
        </div>
      </motion.div>
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <LazyLightTrail />
      </div>
    </section>
  );
}
