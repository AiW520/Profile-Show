"use client";
import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

type Cert = { name: string; url: string };

export default function PersonalBrandClient({ certificates, intro }: { certificates: Cert[]; intro?: string }) {
  const [loadVideo, setLoadVideo] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const heroRef = useRef<HTMLElement | null>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setPrefersReducedMotion(typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    setIsMobile(typeof window !== 'undefined' && window.innerWidth < 768);

    // lazy-load video when hero enters viewport
    try {
      const hero = heroRef.current || document.querySelector('.pb-section');
      if (hero && 'IntersectionObserver' in window && !prefersReducedMotion && !isMobile) {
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
    } catch (e) {
      // ignore
    }

    // fallthrough: still initialize animations below
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (loadVideo && videoRef.current) {
      // try to play when ready; muted + playsInline increases autoplay reliability
      const v = videoRef.current;
      v.play().catch(() => {});
    }

    // animations
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loadVideo]);

  useEffect(() => {
    const sections = document.querySelectorAll('.pb-section');
    sections.forEach((section) => {
      const title = section.querySelector('.pb-title');
      const keys = section.querySelector('.pb-keys');
      if (title) {
        gsap.from(title, {
          y: 28,
          opacity: 0,
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: { trigger: section, start: 'top 85%' },
        });
      }
      if (keys) {
        gsap.from(keys, {
          y: 14,
          opacity: 0,
          duration: 0.6,
          delay: 0.12,
          ease: 'power3.out',
          scrollTrigger: { trigger: section, start: 'top 85%' },
        });
      }
    });

    return () => ScrollTrigger.getAll().forEach((t) => t.kill());
  }, []);

  // 个人品牌完整文案（来源：用户提供）
  const fullContent = {
    headline: '尘先生｜个人品牌介绍',
    tagline: '一个把 AI Agent 当武器、不甘于只写 CRUD 的大二全栈开发。',
    whoami: [
      '我叫李泓震，又自称李尘一。',
      '现在是大二，但说实话，我对自己的定位从来不是"学生"。我是一个实战型的开发者，一个对 AI Agent 架构极度痴迷的人。',
      '我不太喜欢那种"我会 Java、Python、Go"的自我介绍方式——太虚了。我的逻辑是：用项目说话，用代码说话，用解决过的问题说话。',
      '所以如果你想了解我，先往下看我的项目。不需要自我介绍，只需要看我都折腾过什么。',
    ],
    whatidoTitle: '我做什么',
    whatido: [
      'AI Agent 开发 + 全栈工程落地。',
      '我的核心方向是把 AI Agent 从"调调 API"变成真正能用的系统。RAG 检索增强生成、LangChain Agent 工具调用、ReAct 推理模式、本地大模型部署——这些不是简历上的关键词，是我真刀真枪跑通过的。',
      '我不挑技术栈。Java 能写，Python 能写，Go 也在学。React 搭前端，FastAPI 写接口，Spring Boot 写后端，什么场景用什么工具，不纠结。',
      '目前主推的项目是 ChainMind 本地 AI 知识库问答系统，这是我的核心作品，面试的时候我会重点讲。',
    ],
    projectsTitle: '项目经历',
    projects: [
      {
        title: 'ChainMind 本地 AI 知识库问答系统',
        oneline: '本地部署大模型 + RAG + 多轮对话记忆 + LangChain Agent 工具调用。',
        tech: 'FastAPI + LangChain + Ollama + ChromaDB + React',
        highlights: [
          'RAG 检索增强生成：文档切片 + Embedding 向量化，检索时能精准命中相关内容。',
          'LangChain Agent 工具调用：采用 ReAct 模式，让模型自主决定调用哪个工具。',
          '多轮对话记忆：上下文连贯，不是每次都从头开始。',
          '端到端可运行：前后端完整实现，2623 行代码 + 8 大章完整文档。',
        ],
        longDescription: 'ChainMind 面向有隐私/本地化需求的团队，完整实现了文档采集→切片→Embedding→向量检索→结果融合→生成的端到端链路。我负责检索管线与索引策略（如何切分、嵌入粒度与向量维度选择），并在默认索引策略下将召回准确率提升约 12%，同时通过缓存与异步预取把平均响应延迟压缩至可接受范围。前端提供流式响应与交互式调参面板，便于产品方观察模型行为。',
      },
      {
        title: 'AI Agent 客服系统',
        oneline: '8 个自定义工具 + SSE 流式响应 + 对话记忆的企业级客服 Agent。',
        tech: 'FastAPI + LangChain Agent + React + TypeScript + Tailwind',
        highlights: [
          '8 个自定义工具覆盖常见客服场景。',
          'SSE 流式响应，前端可实时看到 Agent 思考过程。',
          '对话上下文记忆，能处理多轮复杂对话。',
        ],
        longDescription: '该系统面向企业客服场景，支持自定义工具（如知识库查询、外部 API 调用、工单创建等），并以 SSE 将模型推理过程流式反馈至前端，提升可观测性。系统设计注重出错恢复与工具调用的幂等性，支持并发会话隔离与会话级别的检索提示定制。',
      },
      {
        title: 'RAG 智能问答助手',
        oneline: '完整 RAG 链路，从文档切分到向量检索到 LLM 生成。',
        tech: 'Python + LangChain + FastAPI + React + ChromaDB',
        highlights: [
          '文档切分 → Embedding → 向量检索 → LLM 生成的完整链路。',
          'ChromaDB 向量数据库，SSE 流式输出与工程级重试/防抖。',
        ],
        longDescription: '此项目侧重于工程化的 RAG 实现：我们做了多种切分策略和提示工程对比，最终选用基于语义窗口的切分并结合召回后重新排序的策略，显著减少了幻觉风险。系统在生产负载下运行稳定，支持在线重建索引与局部增量更新。',
      },
      {
        title: 'Go + Vue.js AI 代码助手',
        oneline: '用 Go 重写后端，实践微服务与 K8s 部署。',
        tech: 'Gin + Vue.js 3 + Ollama + gRPC',
        highlights: ['Gin 三层架构、gRPC 微服务、Saga 分布式事务、K8s 部署实践。'],
        longDescription: '该项目是一次工程化实践，目的是把原型转为可运维的服务。后端用 Go 重写以降低资源占用并提升并发吞吐，采用 gRPC 做内部通信，部署在 k8s 集群中并配套 CI/CD。我们通过端到端压测验证了服务在 100 并发下的稳定性。',
      },
      {
        title: 'Windows 壁纸自动轮换工具',
        oneline: 'Python + Windows API 调用，实现按时间/文件夹自动换壁纸。',
        tech: 'Python + ctypes',
        highlights: ['直接调用 SystemParametersInfoW、JSON 历史记录、防重复策略。'],
        longDescription: '一个轻量级工具，用于按规则自动更换壁纸并记录更换历史，支持以时间段、文件夹或随机策略切换，并提供去重与优先级设置。该工具能在低权限下运行并兼容主流 Windows 版本。',
      },
    ],
    stackTitle: '技术栈',
    stacks: {
      frontend: ['JavaScript / TypeScript', 'React', 'Next.js', 'Vue.js 3', 'Tailwind CSS'],
      backend: ['Java / Spring Boot', 'Python / FastAPI', 'Go / Gin', 'MySQL / Redis / MongoDB / PostgreSQL'],
      ai: ['LangChain', 'RAG', 'Prompt Engineering', 'Ollama / 本地 LLM', 'ChromaDB / Weaviate'],
      infra: ['Docker / Docker Compose', 'Kubernetes', 'Nginx', 'SSL / TLS'],
    },
    beliefTitle: '我相信什么',
    belief: [
      '只会写代码的程序员会死，会解决问题的程序员更值钱。',
      '框架是工具，工具谁都能学；但把需求拆解成可执行方案的能力，不能速成。',
      '我把时间花在：Agent 设计、RAG 优化、系统架构上——不是为了吹，而是为了真遇到问题有办法。',
      'AI 时代的出路不是和 AI 竞争，而是驾驭 AI。',
    ],
  };

  return (
    <main className="min-h-screen relative text-white overflow-hidden">
      {/* 背景：优先使用动态视频（可降级到静态图），并使用懒加载 */}
      {!prefersReducedMotion && !isMobile ? (
        <>
          <video
            ref={videoRef}
            className="bg-video"
            poster="/背景/个人品牌主页背景图片.png"
            muted
            playsInline
            loop
            autoPlay
            preload="metadata"
            aria-hidden
          >
            {loadVideo && <source src="/背景/个人品牌动态背景.mp4" type="video/mp4" />}
          </video>
          <div className="bg-video-overlay" aria-hidden />
        </>
      ) : (
        <div className="absolute inset-0 -z-10 bg-cover bg-center" style={{ backgroundImage: `linear-gradient(180deg, rgba(3,3,6,0.28), rgba(0,0,0,0.6)), url(/背景/个人品牌主页背景图片.png)` }} />
      )}

      <section ref={heroRef} className="pb-section min-h-[60vh] flex items-center">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-left">
            <h1 className="pb-title font-serif font-extrabold text-[clamp(32px,8vw,96px)] leading-tight tracking-tight neon">{fullContent.headline}</h1>
            <p className="mt-6 text-xl md:text-2xl text-zinc-100/90 max-w-3xl">{fullContent.tagline}</p>
            <p className="mt-8 text-zinc-300 max-w-3xl leading-relaxed">{intro || fullContent.whoami[0]}</p>
          </div>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-6 pb-24">
        <section className="pb-section py-12">
          <h2 className="pb-title text-3xl md:text-4xl font-bold">我是谁</h2>
          <div className="mt-6 text-zinc-300 space-y-4">
            {fullContent.whoami.map((p, idx) => (
              <p key={idx} className="leading-relaxed">{p}</p>
            ))}
          </div>
        </section>

        <section className="pb-section py-12">
          <h2 className="pb-title text-3xl md:text-4xl font-bold">{fullContent.whatidoTitle}</h2>
          <div className="mt-6 text-zinc-300 space-y-4">
            {fullContent.whatido.map((p, idx) => (
              <p key={idx} className="leading-relaxed">{p}</p>
            ))}
          </div>
        </section>

        <section className="pb-section py-12">
          <h2 className="pb-title text-3xl md:text-4xl font-bold">{fullContent.projectsTitle}</h2>
          <div className="mt-6 space-y-8">
            {fullContent.projects.map((pr, i) => (
              <article key={i} className="glass p-6 rounded-2xl transform-gpu hover:-translate-y-1 transition-transform duration-300" style={{ willChange: 'transform' }}>
                <h3 className="text-2xl font-semibold">{pr.title}</h3>
                <p className="mt-2 text-zinc-200">{pr.oneline}</p>
                <div className="mt-3 text-sm text-zinc-300">技术栈：{pr.tech}</div>
                <ul className="mt-3 list-disc list-inside text-zinc-300 space-y-1">
                  {pr.highlights.map((h, idx) => (
                    <li key={idx}>{h}</li>
                  ))}
                </ul>
                {pr.longDescription && (
                  <details className="mt-4 text-zinc-200">
                    <summary className="cursor-pointer text-sm font-medium text-zinc-100/90">阅读详细案例</summary>
                    <div className="mt-3 prose-invert text-zinc-200 whitespace-pre-wrap">{pr.longDescription}</div>
                  </details>
                )}
              </article>
            ))}
          </div>
        </section>

        <section className="pb-section py-12">
          <h2 className="pb-title text-3xl md:text-4xl font-bold">{fullContent.stackTitle}</h2>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6 text-zinc-200">
            <div>
              <h4 className="font-semibold">前端</h4>
              <div className="mt-2">{fullContent.stacks.frontend.join(' · ')}</div>
            </div>
            <div>
              <h4 className="font-semibold">后端 / 数据</h4>
              <div className="mt-2">{fullContent.stacks.backend.join(' · ')}</div>
            </div>
            <div>
              <h4 className="font-semibold">AI / 模型</h4>
              <div className="mt-2">{fullContent.stacks.ai.join(' · ')}</div>
            </div>
            <div>
              <h4 className="font-semibold">部署 / 基础设施</h4>
              <div className="mt-2">{fullContent.stacks.infra.join(' · ')}</div>
            </div>
          </div>
        </section>

        <section className="pb-section py-12">
          <h2 className="pb-title text-3xl md:text-4xl font-bold">{fullContent.beliefTitle}</h2>
          <div className="mt-6 text-zinc-300 space-y-3 leading-relaxed">
            {fullContent.belief.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>
        </section>

        <section className="pb-section py-12">
          <h3 className="pb-title text-2xl font-semibold">证书与证明</h3>
          <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
            {certificates.map((c) => (
              <div key={c.name} className="glass p-3 rounded-md flex items-center justify-center">
                <img src={c.url} alt={c.name} className="max-h-28 object-contain" loading="lazy" decoding="async" />
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
