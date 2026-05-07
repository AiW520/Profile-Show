'use client';
import React, { useEffect, useRef, useState } from 'react';
import { getPerformanceHints } from '@/lib/performance';

export default function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [loadVideo, setLoadVideo] = useState(false);

  useEffect(() => {
    const hints = getPerformanceHints();
    // respect user and device preferences
    if (hints.reducedMotion || hints.saveData || hints.isLowEndDevice || hints.slowConnection) return;

    const v = videoRef.current;
    if (!v) return;

    // lazy: wait until element is visible
    let obs: IntersectionObserver | null = null;
    if ('IntersectionObserver' in window) {
      obs = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setLoadVideo(true);
            obs?.disconnect();
          }
        });
      }, { threshold: 0.25 });
      obs.observe(v);
    } else {
      setLoadVideo(true);
    }

    return () => {
      obs?.disconnect();
    };
  }, []);

  return (
    <div className="absolute inset-0 -z-10">
      <video
        ref={videoRef}
        className="w-full h-full object-cover"
        poster="/media/dynamic/hero-poster.svg"
        preload="metadata"
        loop
        playsInline
        muted
      >
        {loadVideo && <source src="/media/dynamic/hero-720p.mp4" type="video/mp4" />}
      </video>
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
    </div>
  );
}
