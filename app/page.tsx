"use client";
import React from 'react';
import PortalCard from '@/components/portal/PortalCard';

export default function HomePortal() {
  return (
    <>
      <main className="min-h-screen flex items-center justify-center px-6 py-24">
        <div className="max-w-6xl w-full text-center">
          <header className="mb-12">
            <h1 className="text-5xl md:text-6xl font-extrabold neon">数字展厅 · 门户</h1>
            <p className="mt-4 text-zinc-300 max-w-2xl mx-auto">进入三个子世界：创意视觉、个人品牌、项目创作。用鼠标或触控探索每一个入口。</p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 justify-center items-stretch">
            <div className="flex justify-center">
              <PortalCard title="创意视觉" subtitle="沉浸式视觉作品" href="/creative" media="/Static/壁纸1.png" />
            </div>

            <div className="flex justify-center">
              <PortalCard title="个人品牌" subtitle="讲述你的故事" href="/personal-brand" media="/Static/14.png" />
            </div>

            <div className="flex justify-center">
              <PortalCard title="项目创作" subtitle="展品与作品集" href="/project-works" media="/Static/壁纸2.png" />
            </div>
          </div>

          <p className="mt-12 text-sm text-zinc-400">提示：将鼠标移到卡片上查看细腻光效，点击卡片可进入对应子主页。</p>
        </div>
      </main>
    </>
  );
}
