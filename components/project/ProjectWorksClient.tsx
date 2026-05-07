"use client";
import React, { useEffect, useRef, useState, useCallback } from 'react';
import { projects as projectsLib } from '@/lib/projects';
import dynamic from 'next/dynamic';

const ProjectScene = dynamic(() => import('@/components/three/ProjectScene'), {
  ssr: false,
  loading: () => <div style={{ width: '100%', height: 360 }} className="bg-zinc-900" />,
});

type ProjectItem = {
  id: string;
  title: string;
  excerpt: string;
  url?: string;
};

export default function ProjectWorksClient({ projects }: { projects: ProjectItem[] }) {
  const [index, setIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [slideWidth, setSlideWidth] = useState<number>(typeof window !== 'undefined' ? window.innerWidth : 0);
  const prefersReducedMotionRef = useRef(false);
  const touchStartX = useRef<number | null>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const clamp = useCallback((n: number) => Math.max(0, Math.min(n, projects.length - 1)), [projects.length]);

  const preloadImage = useCallback((url?: string) => {
    if (!url || typeof window === 'undefined') return;
    const img = new Image();
    img.src = encodeURI(url);
  }, []);

  const preloadVideoMeta = useCallback((url?: string) => {
    if (!url || typeof window === 'undefined') return;
    const v = document.createElement('video');
    v.preload = 'metadata';
    v.src = encodeURI(url);
  }, []);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      prefersReducedMotionRef.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    // preload first few backgrounds and metadata
    preloadImage(projectsLib[0]?.background || projectsLib[0]?.thumbnail);
    if (projectsLib[1]) preloadImage(projectsLib[1].background || projectsLib[1].thumbnail);
    if (projectsLib[2]) preloadImage(projectsLib[2].background || projectsLib[2].thumbnail);
    if (projectsLib[0]) preloadVideoMeta(projectsLib[0].demo);
    // set initial slide width and update on resize
    const updateWidth = () => {
      const w = containerRef.current ? containerRef.current.clientWidth : window.innerWidth;
      setSlideWidth(w);
    };
    updateWidth();
    window.addEventListener('resize', updateWidth);
    return () => window.removeEventListener('resize', updateWidth);
  }, [preloadImage, preloadVideoMeta]);

  const goTo = useCallback(
    (newIndex: number) => {
      newIndex = clamp(newIndex);
      if (newIndex === index) return;
      setIsTransitioning(true);
      setIndex(newIndex);

      // preload adjacent assets for smooth transitions
      const next = projectsLib[newIndex + 1];
      const prev = projectsLib[newIndex - 1];
      preloadImage(projectsLib[newIndex]?.background || projectsLib[newIndex]?.thumbnail);
      if (next) preloadImage(next.background || next.thumbnail);
      if (prev) preloadImage(prev.background || prev.thumbnail);

      preloadVideoMeta(projectsLib[newIndex]?.demo);
      if (next) preloadVideoMeta(next.demo);
      if (prev) preloadVideoMeta(prev.demo);

      const t = setTimeout(() => setIsTransitioning(false), 420);
      return () => clearTimeout(t);
    },
    [clamp, index, preloadImage, preloadVideoMeta]
  );

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') goTo(index - 1);
      else if (e.key === 'ArrowRight') goTo(index + 1);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [index, goTo]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const onPointerDown = (e: PointerEvent) => {
      touchStartX.current = e.clientX;
      (e.target as HTMLElement).setPointerCapture?.((e as any).pointerId);
    };
    const onPointerUp = (e: PointerEvent) => {
      if (touchStartX.current == null) return;
      const dx = e.clientX - touchStartX.current;
      const threshold = Math.max(30, window.innerWidth * 0.08);
      if (dx > threshold) goTo(index - 1);
      else if (dx < -threshold) goTo(index + 1);
      touchStartX.current = null;
    };
    el.addEventListener('pointerdown', onPointerDown);
    el.addEventListener('pointerup', onPointerUp);
    return () => {
      el.removeEventListener('pointerdown', onPointerDown);
      el.removeEventListener('pointerup', onPointerUp);
    };
  }, [index, goTo]);

  return (
    <main className="min-h-screen py-24 px-4 relative">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold neon mb-8">项目创作</h2>
      </div>
      <div ref={containerRef} className="relative w-full h-[70vh] md:h-[72vh] lg:h-[78vh] overflow-hidden">
        <div className="flex h-full" style={{ width: slideWidth * projects.length, transition: 'transform 380ms cubic-bezier(.2,.9,.2,1)', transform: `translateX(-${index * slideWidth}px)` }}>
          {projects.map((p, idx) => {
            const bg = projectsLib[idx % projectsLib.length]?.background || projectsLib[idx % projectsLib.length]?.thumbnail;
            const source = projectsLib[idx % projectsLib.length];
            const title = source?.title || p.title;
            const desc = source?.description || p.excerpt;
            const longDesc = (source as any)?.longDescription || '';
            const tags = (source as any)?.tags || [];
            return (
              <section key={p.id} className="h-full flex items-center justify-center relative" style={{ minWidth: slideWidth }}>
                {/* 静态背景（不再使用视频），统一使用图片以保证稳定性 */}
                <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `linear-gradient(180deg, rgba(0,0,0,0.28), rgba(0,0,0,0.48)), url(${bg ? encodeURI(bg) : ''})` }} />

                {/* 外部链接浮层：GitHub / 演示或博客，放在背景中下方以便显眼 */}
                <div className="absolute left-1/2 z-20 pointer-events-auto" style={{ top: '62%', transform: 'translateX(-50%)' }}>
                  <div className="glass inline-flex items-center gap-3 px-3 py-2 rounded-md">
                    {source?.repo && (
                      <a href={source.repo} target="_blank" rel="noreferrer" className="text-sm text-white bg-black/30 px-3 py-1 rounded">GitHub</a>
                    )}
                    {source?.url && (
                      <a href={source.url} target="_blank" rel="noreferrer" className="text-sm text-white bg-black/30 px-3 py-1 rounded">演示 / 博客</a>
                    )}
                  </div>
                </div>

                <div className="relative z-10 max-w-4xl mx-auto px-6 text-center transform translate-y-12 md:translate-y-16 lg:translate-y-24">
                  <div className="glass p-6 rounded-2xl">
                    <h3 className="text-2xl md:text-3xl font-bold text-white">{title}</h3>
                    <p className="mt-3 text-gray-300">{desc}</p>
                    {longDesc && <p className="mt-4 text-gray-300">{longDesc}</p>}
                    {tags.length > 0 && (
                      <div className="mt-4 flex gap-2 flex-wrap">
                        {tags.map((t: string) => (
                          <span key={t} className="px-3 py-1 bg-white/5 rounded text-gray-200 text-sm">{t}</span>
                        ))}
                      </div>
                    )}
                    <div className="mt-6">
                      <ProjectScene />
                    </div>
                    {p.url && (
                      <div className="mt-4">
                        <a href={p.url} target="_blank" rel="noreferrer" className="underline">
                          演示 / 仓库
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              </section>
            );
          })}
        </div>

        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-auto">
            <button aria-label="上一项" onClick={() => goTo(index - 1)} className="w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white">‹</button>
          </div>
          <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-auto">
            <button aria-label="下一项" onClick={() => goTo(index + 1)} className="w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white">›</button>
          </div>
        </div>

        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-2">
          {projects.map((_, i) => (
            <button key={i} onClick={() => goTo(i)} className={`w-3 h-3 rounded-full ${i === index ? 'bg-white' : 'bg-white/30'}`} aria-label={`转到第${i + 1}项`} />
          ))}
        </div>
      </div>
    </main>
  );
}
