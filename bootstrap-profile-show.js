// bootstrap-profile-show.js
// 用法：在仓库根目录运行 `node bootstrap-profile-show.js`
// 脚本会创建文件、安装依赖、切换/创建分支 feat/init-site 并推送到远端。
// 请确保已安装 Node.js、git，并已登录/有推送权限。

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const REMOTE = 'https://github.com/AiW520/Profile-Show.git';
const BRANCH = 'feat/init-site';

function writeFile(filePath, content) {
  const full = path.join(process.cwd(), filePath);
  const dir = path.dirname(full);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(full, content, 'utf8');
  console.log('WROTE', filePath);
}

function run(cmd, opts = {}) {
  console.log('> ', cmd);
  return execSync(cmd, { stdio: 'inherit', ...opts });
}

// Safety pause (user already allowed overwrite)
console.log('准备创建/覆盖文件并推送到远程：', REMOTE);
console.log('3 秒后开始，按 Ctrl+C 取消。');
Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 3000);

// Files to write
// package.json as object to pretty print
const pkg = {
  name: "profile-show",
  version: "0.1.0",
  private: true,
  scripts: {
    dev: "next dev -p 3000",
    build: "next build",
    start: "next start",
    lint: "next lint",
    analyze: "cross-env ANALYZE=true next build"
  },
  dependencies: {
    "framer-motion": "^10.12.0",
    "gsap": "^3.12.0",
    "howler": "^2.2.3",
    "lenis": "^1.2.0",
    "next": "latest",
    "react": "latest",
    "react-dom": "latest",
    "three": "^0.158.0",
    "@react-three/fiber": "^8.12.0",
    "@react-three/drei": "^9.35.0",
    "@react-three/postprocessing": "^2.10.0"
  },
  devDependencies: {
    "tailwindcss": "^3.5.0",
    "postcss": "^8.4.0",
    "autoprefixer": "^10.4.0",
    "@types/three": "^0.149.0",
    "cross-env": "^7.0.3",
    "typescript": "^5.0.0"
  }
};

writeFile('package.json', JSON.stringify(pkg, null, 2));

writeFile('next.config.js', `/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    unoptimized: false
  },
  webpack(config) {
    config.module.rules.push({
      test: /\\.(glsl|vs|fs|vert|frag)$/,
      type: 'asset/source'
    });
    return config;
  }
};
module.exports = nextConfig;
`);

writeFile('tailwind.config.js', `module.exports = {
  content: [
    "./app/**/*.{ts,tsx,js,jsx}",
    "./components/**/*.{ts,tsx,js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: "#0EA5E9",
        neonA: "#7C3AED",
        neonB: "#06B6D4"
      },
      fontFamily: {
        sans: ["InterVariable", "Inter", "ui-sans-serif", "system-ui"]
      }
    }
  },
  plugins: []
};
`);

writeFile('postcss.config.js', `module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
`);

writeFile('.gitignore', `node_modules
.next
out
dist
.env.local
.env.development.local
.env.test.local
.env.production.local
.DS_Store
.vscode
`);

// TypeScript config
writeFile('tsconfig.json', `{
  "compilerOptions": {
    "target": "ESNext",
    "lib": ["DOM", "DOM.Iterable", "ESNext"],
    "allowJs": true,
    "skipLibCheck": true,
    "esModuleInterop": true,
    "allowSyntheticDefaultImports": true,
    "strict": true,
    "forceConsistentCasingInFileNames": true,
    "module": "ESNext",
    "moduleResolution": "Node",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "noEmit": true,
    "incremental": true,
    "types": ["node"]
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx"],
  "exclude": ["node_modules"]
}
`);

writeFile('next-env.d.ts', `/// <reference types="next" />
/// <reference types="next/image-types/global" />

// NOTE: This file should not be edited
`);

writeFile('README.md', `# Profile Show — 本地运行

1. 安装依赖
\`\`\`bash
npm install
\`\`\`

2. 本地开发
\`\`\`bash
npm run dev
# 打开 http://localhost:3000
\`\`\`

3. 构建生产
\`\`\`bash
npm run build
npm run start
\`\`\`

说明：把你的素材（如 Dynamic/ 里的主视频）复制到 \`public/media/dynamic/\`，并确保生成 \`hero-poster.jpg\` 与 \`hero-720p.webm\`（或 mp4）。
`);

writeFile('app/layout.tsx', `import './globals.css';
import React from 'react';
import Providers from '@/components/global/Providers';

export const metadata = {
  title: 'Profile — [Your Name]',
  description: '沉浸式个人品牌展示',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
`);

writeFile('app/page.tsx', `import React from 'react';
import Hero from '@/components/hero/Hero';
import AboutScroller from '@/components/about/AboutScroller';
import ProjectsScroller from '@/components/projects/ProjectsScroller';
import FeaturedExperience from '@/components/featured/FeaturedExperience';
import InteractiveSphere from '@/components/interactive/InteractiveSphere';

export default function Home() {
  return (
    <main>
      <Hero />
      <AboutScroller />
      <ProjectsScroller />
      <FeaturedExperience />
      <InteractiveSphere />
      <footer className="py-20 text-center">
        <div className="max-w-3xl mx-auto">
          <h3 className="text-3xl font-semibold neon">Ready to Collaborate?</h3>
          <p className="mt-4">Email: <a href="mailto:3029956183@qq.com" className="underline">3029956183@qq.com</a></p>
        </div>
      </footer>
    </main>
  );
}
`);

writeFile('app/globals.css', `@tailwind base;
@tailwind components;
@tailwind utilities;

/* design tokens */
:root{
  --bg:#030316;
  --glass: rgba(255,255,255,0.06);
  --neon-gradient: linear-gradient(90deg, #4F46E5 0%, #8B5CF6 50%, #06B6D4 100%);
  --accent: 220 100% 60%;
}

/* base */
html,body,#__next{height:100%}
body{
  background:var(--bg);
  color:#e6eef8;
  font-family:system-ui, -apple-system, "Inter", "InterVariable", sans-serif;
  -webkit-font-smoothing:antialiased;
  -moz-osx-font-smoothing:grayscale;
  overflow-x:hidden;
}

/* neon text */
.neon {
  background: var(--neon-gradient);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

/* glass */
.glass {
  background: linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01));
  backdrop-filter: blur(6px);
  border: 1px solid rgba(255,255,255,0.04);
}

/* pointer trail overlay (fast fallback) */
.pointer-trail {
  position: fixed;
  inset: 0;
  pointer-events: none;
  mix-blend-mode: screen;
  z-index: 60;
}

/* film letterbox */
.letterbox {
  position: fixed;
  left:0;
  right:0;
  height: 0;
  pointer-events: none;
  z-index: 80;
}
`);

// components/global/Providers.tsx
writeFile('components/global/Providers.tsx', `'use client'
import React from 'react';
import LenisProvider from './LenisProvider';
import MotionLayout from './MotionLayout';

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <LenisProvider>
      <MotionLayout>
        {children}
      </MotionLayout>
    </LenisProvider>
  );
}
`);

// components/global/LenisProvider.tsx
writeFile('components/global/LenisProvider.tsx', `'use client'
import React, { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import gsap from 'gsap';

gsap.registerPlugin(ScrollTrigger);

export default function LenisProvider({ children }: { children: React.ReactNode }) {
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smooth: true,
      direction: 'vertical'
    });

    function raf(time: number) {
      lenis.raf(time);
      ScrollTrigger.update();
      rafRef.current = requestAnimationFrame(raf);
    }
    rafRef.current = requestAnimationFrame(raf);

    const scroller = document.scrollingElement || document.documentElement;
    ScrollTrigger.scrollerProxy(scroller as any, {
      scrollTop(value?: number) {
        if (arguments.length) {
          lenis.scrollTo(value);
        }
        return lenis.scroll;
      },
      getBoundingClientRect() {
        return { top: 0, left: 0, width: window.innerWidth, height: window.innerHeight };
      },
      pinType: (scroller as HTMLElement).style.transform ? 'transform' : 'fixed'
    });

    const onResize = () => ScrollTrigger.refresh();
    window.addEventListener('resize', onResize);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      lenis.destroy();
      window.removeEventListener('resize', onResize);
      ScrollTrigger.kill();
    };
  }, []);

  return <>{children}</>;
}
`);

// components/global/MotionLayout.tsx
writeFile('components/global/MotionLayout.tsx', `'use client';
import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { usePathname } from 'next/navigation';

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  enter: { opacity: 1, y: 0, transition: { duration: 0.9, ease: 'easeOut' } },
  exit: { opacity: 0, y: -10, transition: { duration: 0.6, ease: 'easeInOut' } }
};

export default function MotionLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={pathname}
        initial="initial"
        animate="enter"
        exit="exit"
        variants={pageVariants}
        style={{ minHeight: '100vh' }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
`);

// components/hero/Hero.tsx
writeFile('components/hero/Hero.tsx', `'use client';
import React, { Suspense } from 'react';
import dynamic from 'next/dynamic';
import HeroVideo from './HeroVideo';
import { motion } from 'framer-motion';

const LightTrailLayer = dynamic(() => import('./LightTrailLayer'), { ssr: false });

const titleVariants = {
  hidden: { opacity: 0, y: 20 },
  show: (i = 1) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.35, duration: 0.8, ease: 'easeOut' }
  })
};

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <HeroVideo />
      <div className="absolute inset-0 pointer-events-none">
        <Suspense fallback={null}>
          <LightTrailLayer />
        </Suspense>
      </div>
      <div className="absolute inset-0 flex items-center justify-center z-20">
        <div className="text-center">
          <motion.h1 className="text-6xl font-extrabold neon" initial="hidden" animate="show" variants={titleVariants} custom={1}>
            [Your Name]
          </motion.h1>
          <motion.p className="mt-4 text-xl text-gray-200" initial="hidden" animate="show" variants={titleVariants} custom={2}>
            创造未来感 · 数字艺术与交互设计
          </motion.p>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { delay: 1.4 } }} className="mt-8">
            <a href="#projects" className="px-6 py-3 glass rounded-lg inline-block">进入世界</a>
          </motion.div>
        </div>
      </div>
      <div className="pointer-trail" id="pointer-trail"></div>
    </section>
  );
}
`);

// components/hero/HeroVideo.tsx
writeFile('components/hero/HeroVideo.tsx', `'use client';
import React, { useEffect, useRef } from 'react';

export default function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = true;
    v.playsInline = true;
    const tryPlay = async () => {
      try {
        await v.play();
      } catch (e) {
        // autoplay prevented
      }
    };
    const t = setTimeout(tryPlay, 800);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="absolute inset-0 -z-10">
      <video
        ref={videoRef}
        className="w-full h-full object-cover"
        poster="/media/dynamic/hero-poster.jpg"
        preload="metadata"
        loop
        playsInline
        muted
      >
        <source src="/media/dynamic/hero-720p.webm" type="video/webm" />
        <source src="/media/dynamic/hero-720p.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
    </div>
  );
}
`);

// components/hero/LightTrailLayer.tsx
writeFile('components/hero/LightTrailLayer.tsx', `'use client';
import React, { useRef, useEffect, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const vertex = \`
varying vec2 vUv;
void main(){
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0);
}
\`;

const fragment = \`
precision highp float;
uniform vec2 u_mouse;
uniform float u_time;
uniform vec2 u_resolution;
uniform vec3 u_color;
varying vec2 vUv;

float circle(vec2 uv, vec2 p, float r){
  return smoothstep(r, r - 0.01, distance(uv,p));
}

void main(){
  vec2 uv = vUv;
  vec2 p = u_mouse / u_resolution;
  float t = u_time * 0.2;
  float c = 0.0;
  c += 0.9 - circle(uv, p, 0.12 + sin(t)*0.02);
  vec3 col = mix(vec3(0.02,0.01,0.04), u_color, clamp(c*1.4,0.0,1.0));
  float glow = 0.0;
  glow += 0.15 / (0.0001 + distance(uv,p));
  col += glow * 1.2 * vec3(0.6,0.3,1.0);
  gl_FragColor = vec4(col, 1.0);
}
\`;

function useMouseUniform() {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  useEffect(() => {
    let mx = 0, my = 0;
    const move = (e: PointerEvent) => {
      mx = e.clientX;
      my = window.innerHeight - e.clientY;
      setMouse({ x: mx, y: my });
    };
    window.addEventListener('pointermove', move);
    return () => window.removeEventListener('pointermove', move);
  }, []);
  return mouse;
}

function Plane() {
  const ref = useRef<any>();
  const mouse = useMouseUniform();
  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.material.uniforms.u_time.value += delta;
      ref.current.material.uniforms.u_mouse.value.x = mouse.x;
      ref.current.material.uniforms.u_mouse.value.y = mouse.y;
      ref.current.material.uniforms.u_resolution.value.x = state.viewport.width;
      ref.current.material.uniforms.u_resolution.value.y = state.viewport.height;
    }
  });
  return (
    <mesh ref={ref}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        uniforms={{
          u_time: { value: 0 },
          u_mouse: { value: new THREE.Vector2(0, 0) },
          u_resolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) },
          u_color: { value: new THREE.Color(0.48, 0.18, 0.95) }
        }}
        vertexShader={vertex}
        fragmentShader={fragment}
        depthWrite={false}
        depthTest={false}
        transparent={true}
      />
    </mesh>
  );
}

export default function LightTrailLayer() {
  return (
    <Canvas className="absolute inset-0 -z-20" camera={{ position: [0, 0, 1] }}>
      <ambientLight intensity={0.6} />
      <Plane />
    </Canvas>
  );
}
`);

// lib/gsap.ts
writeFile('lib/gsap.ts', `import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
export function initGSAP() {
  if (typeof window === 'undefined') return;
  try {
    gsap.registerPlugin(ScrollTrigger);
  } catch (e) {
    const gsapLib = require('gsap');
    const ScrollTrig = require('gsap/ScrollTrigger').ScrollTrigger;
    gsapLib.registerPlugin(ScrollTrig);
  }
}
`);

// lib/shaders/lightTrail.glsl
writeFile('lib/shaders/lightTrail.glsl', `// placeholder GLSL shader for light trail
precision highp float;
uniform vec2 u_mouse;
uniform float u_time;
uniform vec2 u_resolution;
uniform vec3 u_color;
varying vec2 vUv;
// shader content used inline in LightTrailLayer.tsx
`);

// components/about/AboutScroller.tsx
writeFile('components/about/AboutScroller.tsx', `'use client';
import React, { useEffect, useRef } from 'react';
import { initGSAP } from '@/lib/gsap';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function AboutScroller() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    initGSAP();
    const ctx = gsap.context(() => {
      const sections = gsap.utils.toArray('.about-section');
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
    <section ref={containerRef} className="min-h-screen">
      <div className="about-section h-screen flex items-center justify-center">
        <div className="max-w-4xl text-center">
          <h2 className="text-4xl font-bold neon">我是谁</h2>
          <p className="mt-6 text-lg text-gray-300">设计驱动的工程师，擅长将技术与审美融合为可触达的体验。</p>
        </div>
      </div>
      <div className="about-section h-screen flex items-center justify-center glass">
        <div className="max-w-3xl text-center">
          <h3 className="text-3xl font-semibold">关键词</h3>
          <p className="mt-4">交互 / 未来 / 数字艺术 / 电影化</p>
        </div>
      </div>
    </section>
  );
}
`);

// components/projects/ProjectsScroller.tsx
writeFile('components/projects/ProjectsScroller.tsx', `'use client';
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { initGSAP } from '@/lib/gsap';

export default function ProjectsScroller() {
  const wrapRef = useRef<HTMLDivElement | null>(null);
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
        end: () => \`+=\${width}\`
      }
    });
  }, []);
  return (
    <section id="projects" className="min-h-screen relative">
      <div ref={wrapRef} className="h-screen flex items-center">
        <div className="project-card w-screen flex-shrink-0 flex items-center justify-center">
          <div className="max-w-3xl text-center">
            <h3 className="text-4xl font-bold">项目 A</h3>
            <p className="mt-4">沉浸式视频 + 交互式光轨</p>
          </div>
        </div>
        <div className="project-card w-screen flex-shrink-0 flex items-center justify-center">
          <div className="max-w-3xl text-center">
            <h3 className="text-4xl font-bold">项目 B</h3>
            <p className="mt-4">WebGL 实验 / GPU 粒子</p>
          </div>
        </div>
      </div>
    </section>
  );
}
`);

// components/featured/FeaturedExperience.tsx
writeFile('components/featured/FeaturedExperience.tsx', `'use client';
import React from 'react';
import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';

const LazyLightTrail = dynamic(() => import('../hero/LightTrailLayer'), { ssr: false });

export default function FeaturedExperience() {
  return (
    <section className="min-h-screen relative flex items-center justify-center">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2 }}>
        <div className="w-[90vw] h-[60vh] glass rounded-xl overflow-hidden">
          <video className="w-full h-full object-cover" controls playsInline poster="/media/dynamic/hero-poster.jpg">
            <source src="/media/dynamic/hero-720p.webm" type="video/webm" />
            <source src="/media/dynamic/hero-720p.mp4" type="video/mp4" />
          </video>
        </div>
      </motion.div>
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <LazyLightTrail />
      </div>
    </section>
  );
}
`);

// components/interactive/InteractiveSphere.tsx
writeFile('components/interactive/InteractiveSphere.tsx', `'use client';
import React from 'react';
import dynamic from 'next/dynamic';

const R3FSphere = dynamic(() => import('./InteractiveSphereCanvas'), { ssr: false });

export default function InteractiveSphere() {
  return (
    <section className="min-h-[60vh] flex items-center justify-center">
      <div className="w-full h-[60vh]">
        <R3FSphere />
      </div>
    </section>
  );
}
`);

// components/interactive/InteractiveSphereCanvas.tsx
writeFile('components/interactive/InteractiveSphereCanvas.tsx', `'use client';
import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function Points() {
  const ref = useRef<any>();
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y += 0.002;
    ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.1;
  });
  const count = 800;
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const r = 1 + Math.random() * 0.6;
    positions[i * 3] = (Math.random() - 0.5) * r;
    positions[i * 3 + 1] = (Math.random() - 0.5) * r;
    positions[i * 3 + 2] = (Math.random() - 0.5) * r;
  }
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" array={positions} itemSize={3} count={count} />
      </bufferGeometry>
      <pointsMaterial size={0.02} color="#9f7aea" sizeAttenuation />
    </points>
  );
}

export default function InteractiveSphereCanvas() {
  return (
    <Canvas camera={{ position: [0, 0, 2.2] }}>
      <ambientLight intensity={0.9} />
      <Points />
    </Canvas>
  );
}
`);

// public/media readme and optional copy of Dynamic/仙男.mp4 if exists
writeFile('public/media/README.txt', `请把你的原始视频与图片放到此目录。
建议：
- public/media/dynamic/hero-720p.webm
- public/media/dynamic/hero-720p.mp4
- public/media/dynamic/hero-poster.jpg
`);

// Try to copy Dynamic/仙男.mp4 if exists in repo root or workspace (common paths)
const candidates = [
  path.join(process.cwd(), 'Dynamic', '仙男.mp4'),
  path.join(process.cwd(), 'Dynamic', 'xiannan.mp4'),
  path.join(process.cwd(), 'dynamic', '仙男.mp4'),
  path.join(process.cwd(), 'Dynamic', 'hero.mp4')
];

let copied = false;
for (const c of candidates) {
  if (fs.existsSync(c)) {
    const destDir = path.join(process.cwd(), 'public', 'media', 'dynamic');
    fs.mkdirSync(destDir, { recursive: true });
    const dest = path.join(destDir, 'hero-720p.mp4');
    fs.copyFileSync(c, dest);
    console.log('已复制视频到', dest);
    copied = true;
    break;
  }
}
if (!copied) {
  console.log('未在常见位置发现原始视频（Dynamic/仙男.mp4）。请手动把视频复制到 public/media/dynamic/ 并命名为 hero-720p.mp4 或运行 ffmpeg 转码生成 webm/mp4。');
}

// Now install dependencies
try {
  run('npm install');
} catch (e) {
  console.error('npm install 失败，请手动运行 npm install 并检查网络或权限。', e);
  process.exit(1);
}

// Initialize git if not present
if (!fs.existsSync(path.join(process.cwd(), '.git'))) {
  try {
    run('git init');
  } catch (e) {
    console.error('git init 失败，请确保已安装 git.');
  }
}

// Ensure remote origin
let remoteExists = false;
try {
  const remoteUrl = execSync('git remote get-url origin', { stdio: ['pipe', 'pipe', 'ignore'] }).toString().trim();
  console.log('当前 origin:', remoteUrl);
  remoeExists = true;
} catch (e) {
  remoteExists = false;
}

if (!remoteExists) {
  try {
    run('git remote add origin ' + REMOTE);
  } catch (e) {
    console.error('添加远程失败，请手动添加 remote。', e);
  }
} else {
  try {
    run('git remote set-url origin ' + REMOTE);
  } catch (e) {
    console.error('设置远程 URL 失败：', e);
  }
}

// Create + switch to branch
try {
  run('git checkout -B ' + BRANCH);
} catch (e) {
  console.error('git checkout 失败', e);
}

// Add, commit, push
try {
  run('git add -A');
  run('git commit -m "chore: init nextjs + tailwind skeleton"');
} catch (e) {
  console.log('可能没有变更可提交或 commit 失败：', e.message || e);
}

try {
  run('git push -u origin ' + BRANCH);
  console.log('推送完成：分支', BRANCH);
} catch (e) {
  console.error('推送失败，可能需要手动设置凭证或先拉取远程分支保护设置。错误：', e.message || e);
}

console.log('脚本完成。请检查本地运行：npm run dev （或查看远端仓库分支）');