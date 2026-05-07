'use client';
import React, { useEffect, useRef } from 'react';
import { initGSAP } from '@/lib/gsap';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function AboutScroller() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    initGSAP();
    const ctx = gsap.context(() => {
      const sections = gsap.utils.toArray<HTMLElement>('.about-section');
      sections.forEach((sec, i) => {
        ScrollTrigger.create({
          trigger: sec,
          start: 'top top',
          end: '+=100%',
          pin: true,
          pinSpacing: false,
          scrub: true
        });
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={containerRef} className="min-h-screen">
      <div className="about-section h-screen flex items-center justify-center">
        <div className="max-w-4xl text-center">
          <h2 className="text-4xl font-bold neon">关于创作者</h2>
          <p className="mt-6 text-lg text-gray-300">我在技术与艺术的交界处工作，用代码、光与声音构建可触的叙事——每一件作品都是一次对感知边界的实验。</p>
        </div>
      </div>
      <div className="about-section h-screen flex items-center justify-center glass">
        <div className="max-w-3xl text-center">
          <h3 className="text-3xl font-semibold">关键词</h3>
          <p className="mt-4">交互 · 生成式 · 影像 · 实验艺术</p>
        </div>
      </div>
    </section>
  );
}
