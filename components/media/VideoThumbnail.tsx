"use client";
import React, { useEffect, useRef, useState } from 'react';
import { getPerformanceHints } from '@/lib/performance';

export default function VideoThumbnail({ src, poster, alt }: { src: string; poster?: string; alt?: string }) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [visible, setVisible] = useState(false);
  const hints = typeof window !== 'undefined' ? getPerformanceHints() : { isLowEndDevice: false, saveData: false, slowConnection: false, reducedMotion: false };

  useEffect(() => {
    if (!containerRef.current) return;
    if (hints.isLowEndDevice || hints.saveData || hints.slowConnection) return; // don't lazy-load video on low-end
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      });
    }, { threshold: 0.25 });
    obs.observe(containerRef.current);
    return () => obs.disconnect();
  }, [containerRef.current]);

  useEffect(() => {
    if (!visible || !videoRef.current) return;
    const v = videoRef.current;
    // try to play muted loop for thumbnail effect
    v.muted = true;
    v.playsInline = true;
    const tryPlay = async () => {
      try { await v.play(); } catch (e) { /* ignore */ }
    };
    tryPlay();
  }, [visible]);

  if (hints.isLowEndDevice || hints.saveData || hints.slowConnection) {
    return (
      <div ref={containerRef} className="w-full h-full bg-zinc-900 flex items-center justify-center">
        {poster ? <img src={poster} alt={alt || 'video poster'} className="w-full h-full object-cover" /> : <div className="w-full h-full bg-zinc-800" />}
      </div>
    );
  }

  return (
    <div ref={containerRef} className="w-full h-full bg-zinc-900 relative">
      {!visible && (poster ? <img src={poster} alt={alt || 'video poster'} className="w-full h-full object-cover" /> : <div className="w-full h-full bg-zinc-800" />)}
      {visible && (
        <video ref={videoRef} className="w-full h-full object-cover" preload="metadata" loop playsInline muted>
          <source src={src} />
        </video>
      )}
    </div>
  );
}
