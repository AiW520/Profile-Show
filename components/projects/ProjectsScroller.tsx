'use client';
import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { initGSAP } from '@/lib/gsap';
import { projects } from '@/lib/projects';

export default function ProjectsScroller() {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<HTMLDivElement[]>([]);
  const [viewMode, setViewMode] = useState<'scroller' | 'grid'>('scroller');
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    initGSAP();
    gsap.registerPlugin(ScrollTrigger);
    const el = wrapRef.current;
    if (!el) return;
    const sections = el.querySelectorAll('.project-card');
    const total = sections.length;
    const width = el.scrollWidth;
    gsap.to(sections, {
      xPercent: -100 * (total - 1),
      ease: 'none',
      scrollTrigger: {
        trigger: el,
        pin: true,
        scrub: 0.8,
        end: () => `+=${width}`
      }
    });
  }, []);

  useEffect(() => {
    // Respect user preference & mobile devices for reduced motion / video autoplay
    setPrefersReducedMotion(typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    setIsMobile(typeof window !== 'undefined' && window.innerWidth < 768);

    if (typeof window === 'undefined') return;
    if (!('IntersectionObserver' in window) || prefersReducedMotion || isMobile) return;

    const observers: IntersectionObserver[] = [];
    const preloadImage = (url?: string) => {
      try {
        if (!url) return;
        const img = new Image();
        img.src = encodeURI(url);
      } catch (e) {}
    };

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const idx = cardRefs.current.indexOf(entry.target as HTMLDivElement);
          if (idx >= 0 && entry.isIntersecting) {
            // Preload adjacent background images for faster display
            const nextBg = projects[idx + 1] ? projects[idx + 1].background || projects[idx + 1].thumbnail : undefined;
            const prevBg = projects[idx - 1] ? projects[idx - 1].background || projects[idx - 1].thumbnail : undefined;
            preloadImage(nextBg);
            preloadImage(prevBg);
          }
        });
      },
      { threshold: 0.5, root: null }
    );

    cardRefs.current.forEach((c) => c && obs.observe(c));
    observers.push(obs);

    return () => observers.forEach((o) => o.disconnect());
  }, [prefersReducedMotion, isMobile]);

  return (
    <section id="projects" className="min-h-screen relative">
      <div className="absolute top-4 right-4 z-50">
        <div className="flex gap-2">
          <button onClick={() => setViewMode('scroller')} className={`px-3 py-1 rounded text-sm ${viewMode === 'scroller' ? 'bg-white/10' : 'bg-white/5'}`}>滚动展示</button>
          <button onClick={() => setViewMode('grid')} className={`px-3 py-1 rounded text-sm ${viewMode === 'grid' ? 'bg-white/10' : 'bg-white/5'}`}>快速网格</button>
        </div>
      </div>

      {viewMode === 'grid' ? (
        <div className="max-w-6xl mx-auto px-6 py-8">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {projects.map((p) => (
              <a key={p.id} href={`/projects/${p.id}`} className="block rounded-lg overflow-hidden glass hover:shadow-lg transition-transform transform hover:-translate-y-1">
                <div className="w-full h-40 bg-gray-900 overflow-hidden">
                  <img src={encodeURI(p.thumbnail)} alt={p.title} loading="lazy" className="w-full h-full object-cover" />
                </div>
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-white">{p.title}</h3>
                  <p className="text-gray-300 text-sm mt-2 line-clamp-3">{p.description}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      ) : (
        <div ref={wrapRef} className="h-screen flex items-center">
          {projects.map((p, idx) => (
          <div
            key={p.id}
            ref={(el) => {
              if (!el) return;
              cardRefs.current[idx] = el;
            }}
            className="project-card relative w-screen flex-shrink-0 flex items-center"
          >
            {/* 背景：使用静态图片以确保稳定性与快速加载 */}
            <div
              className="absolute inset-0 bg-cover bg-center pseudo-dynamic"
              style={{ backgroundImage: `linear-gradient(180deg, rgba(0,0,0,0.18), rgba(0,0,0,0.36)), url(${encodeURI(p.background || p.thumbnail)})` }}
            />

            {/* 外部链接浮层：GitHub / 演示或博客，定位于背景的中下位置 */}
            <div className="absolute left-1/2 z-20 pointer-events-auto" style={{ top: '62%', transform: 'translateX(-50%)' }}>
              <div className="glass inline-flex items-center gap-3 px-3 py-2 rounded-md">
                {p.repo && (
                  <a href={p.repo} target="_blank" rel="noreferrer" className="text-sm text-white bg-black/30 px-3 py-1 rounded">GitHub</a>
                )}
                {p.url && (
                  <a href={p.url} target="_blank" rel="noreferrer" className="text-sm text-white bg-black/30 px-3 py-1 rounded">演示 / 博客</a>
                )}
              </div>
            </div>

            <div className="relative max-w-4xl mx-auto px-6 text-center z-10 glass p-8 rounded-lg transform translate-y-12 md:translate-y-16 lg:translate-y-24">
              <h3 className="text-4xl md:text-5xl font-bold text-white drop-shadow-md">{p.title}</h3>
              <p className="mt-4 text-gray-200 max-w-2xl mx-auto leading-relaxed">{p.description}</p>
              {p.longDescription && <p className="mt-4 text-gray-300 max-w-3xl mx-auto leading-relaxed hidden md:block">{p.longDescription}</p>}

              <div className="mt-6 flex gap-2 justify-center flex-wrap">
                {p.tags.map((tag) => (
                  <span key={tag} className="px-3 py-1 bg-white/5 rounded text-gray-200 text-sm">{tag}</span>
                ))}
              </div>

              <div className="mt-6 flex items-center justify-center gap-4">
                <Link href={`/projects/${p.id}`} className="px-5 py-2 bg-white/10 hover:bg-white/20 rounded text-white text-sm glass">查看详情</Link>
                <Link href={`/projects/${p.id}`} className="px-4 py-2 border border-white/10 rounded text-white text-sm">观看演示</Link>
              </div>
            </div>
          </div>
          ))}
        </div>
      )}
    </section>
  );
}
