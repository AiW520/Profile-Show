"use client";
import React, { useState } from 'react';
import { dynamicVideos, projects } from '@/lib/projects';
import VideoThumbnail from '@/components/media/VideoThumbnail';
import { getPerformanceHints } from '@/lib/performance';

export default function Gallery() {
  const [active, setActive] = useState<string | null>(null);
  const items = dynamicVideos;
  const hints = typeof window !== 'undefined' ? getPerformanceHints() : { isLowEndDevice: false, saveData: false, slowConnection: false };

  return (
    <section id="gallery" className="py-20 bg-gradient-to-b from-black/60 to-transparent">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl text-white font-bold mb-6">画廊 — 动态与影像</h2>
        <p className="text-gray-300 mb-8">全量影像与短片，作为叙事与实验的载体，支持在页面内预览与放大播放。</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((src, idx) => (
            <button key={src} onClick={() => setActive(src)} className="group bg-white/3 rounded-2xl overflow-hidden border border-white/5 p-0">
              <div className="relative h-48">
                <VideoThumbnail src={src} poster={projects[idx % projects.length].thumbnail} alt={projects[idx % projects.length].title} />
              </div>
              <div className="p-4 text-left">
                <h3 className="text-lg text-white font-semibold">{projects[idx % projects.length].title}</h3>
                <p className="text-gray-300 text-sm mt-2">{projects[idx % projects.length].description}</p>
              </div>
            </button>
          ))}
        </div>

        {active && (
          <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-6">
            <div className="max-w-6xl w-full">
              <div className="flex justify-end mb-4">
                <button className="text-white bg-white/5 px-3 py-1 rounded" onClick={() => setActive(null)}>关闭</button>
              </div>
              <div className="bg-black rounded-lg overflow-hidden">
                <video src={active} controls autoPlay={!hints.saveData && !hints.isLowEndDevice} className="w-full h-auto" />
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
