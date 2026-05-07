"use client";
import React, { useEffect, useRef, useState } from 'react';

type Props = {
  backgroundImage?: string;
  backgroundVideo?: string;
  title: string;
  subtitle?: string;
  autoPlay?: boolean;
};

export default function ProjectHeroClient({ backgroundImage, backgroundVideo, title, subtitle, autoPlay }: Props) {
  const [loadVideo, setLoadVideo] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const heroRef = useRef<HTMLDivElement | null>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const reduced = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const mobile = typeof window !== 'undefined' && window.innerWidth < 768;
    setPrefersReducedMotion(reduced);
    setIsMobile(mobile);

    // If caller requests immediate autoplay on page load (项目详情页)，优先直接加载视频
    if (autoPlay && backgroundVideo && !reduced && !mobile) {
      setLoadVideo(true);
      return;
    }

    try {
      const hero = heroRef.current;
      if (hero && 'IntersectionObserver' in window && !reduced && !mobile && backgroundVideo) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              setLoadVideo(true);
              io.disconnect();
            }
          });
        }, { threshold: 0.15, rootMargin: '200px' });
        io.observe(hero as Element);
        return () => io.disconnect();
      }
    } catch (e) {}
  }, [backgroundVideo, autoPlay]);

  useEffect(() => {
    if (loadVideo && videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  }, [loadVideo]);

  return (
    <div ref={heroRef} className="relative h-[56vh] md:h-[48vh] lg:h-[44vh] overflow-hidden">
      {!prefersReducedMotion && !isMobile && backgroundVideo ? (
        <>
          <video
            ref={videoRef}
            className="bg-video"
            poster={backgroundImage ? encodeURI(backgroundImage) : undefined}
            muted
            playsInline
            loop
            autoPlay
            preload="metadata"
            aria-hidden
          >
            {loadVideo && <source src={encodeURI(backgroundVideo)} type="video/mp4" />}
          </video>
          <div className="bg-video-overlay" aria-hidden />
        </>
      ) : (
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `linear-gradient(180deg, rgba(0,0,0,0.18), rgba(0,0,0,0.4)), url(${backgroundImage ? encodeURI(backgroundImage) : ''})`
          }}
        />
      )}

      <div className="absolute inset-0 flex items-end">
        <div className="max-w-5xl mx-auto px-6 pb-14">
          <div className="glass p-4 rounded-md inline-block">
            <h1 className="text-4xl md:text-5xl text-white font-extrabold hero-title">{title}</h1>
            {subtitle && <p className="mt-3 text-gray-100 max-w-3xl leading-relaxed hero-subtitle">{subtitle}</p>}
          </div>
        </div>
      </div>
    </div>
  );
}
