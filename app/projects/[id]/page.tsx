import React from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { projects } from '@/lib/projects';
import { notFound } from 'next/navigation';

const ProjectHeroClient = dynamic(() => import('@/components/projects/ProjectHeroClient'), { ssr: false });

export function generateStaticParams() {
  return projects.map((p) => ({ id: p.id }));
}

export default function ProjectPage({ params }: { params: { id: string } }) {
  const project = projects.find((p) => p.id === params.id);
  if (!project) return notFound();

  return (
    <main className="min-h-screen">
      <ProjectHeroClient
        backgroundImage={project.background || project.thumbnail}
        backgroundVideo={project.demo}
        autoPlay={true}
        title={project.title}
        subtitle={project.description}
      />

      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="prose prose-invert mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-white">概述</h2>
          <p className="text-gray-200 mt-2 leading-relaxed">{project.description}</p>
          {project.longDescription && (
            <>
              <h3 className="mt-6 text-xl font-semibold text-white">创作说明</h3>
              <p className="text-gray-300 mt-2 leading-relaxed">{project.longDescription}</p>
            </>
          )}

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="rounded-lg overflow-hidden shadow-lg bg-black/30 glass p-4">
              <h4 className="text-white font-semibold">演示</h4>
              <div className="mt-3">
                <video src={project.demo} controls className="w-full h-auto rounded-md bg-black" />
              </div>
            </div>

            <div className="lg:col-span-2 rounded-lg glass p-6">
              <h4 className="text-white font-semibold">技术与实现</h4>
              <p className="text-gray-300 mt-3 leading-relaxed">本项目采用 WebGL 与 three.js 为渲染基础，结合自定义 GLSL 着色器与 GPU 粒子系统，使用 React + @react-three/fiber 管理场景生命周期。GSAP 用于页面与时间轴动画，音频/视频数据用作参数驱动以实现实时互动与生成式视觉效果。</p>

              <h5 className="mt-4 text-white font-medium">关键点</h5>
              <ul className="text-gray-300 mt-2 list-disc list-inside">
                <li>高性能渲染：使用帧缓冲与按需更新策略</li>
                <li>交互性：Pointer/Touch 事件映射到场景参数</li>
                <li>生成式控制：使用外部模型或音频作为参数源</li>
              </ul>

              <div className="mt-6">
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="px-3 py-1 bg-white/5 rounded text-gray-200 text-sm">{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10">
            <h4 className="text-white font-semibold">相关项目</h4>
            <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
              {projects.filter((q) => q.id !== project.id).slice(0, 3).map((q) => (
                <a key={q.id} href={`/projects/${q.id}`} className="block rounded-lg overflow-hidden glass p-4 hover:scale-[1.01] transition-transform">
                  <div className="text-white font-medium">{q.title}</div>
                  <div className="text-gray-300 text-sm mt-2">{q.description}</div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
