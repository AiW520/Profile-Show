'use client';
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
        <div className="text-center px-4">
          <motion.h1
            className="text-[clamp(36px,8vw,96px)] md:text-[clamp(48px,9vw,110px)] font-extrabold neon hero-title max-w-4xl mx-auto leading-[1.12] tracking-tight break-words"
            initial="hidden"
            animate="show"
            variants={titleVariants}
            custom={1}
          >
            视觉·交互 · 未来
          </motion.h1>
          <motion.p
            className="mt-4 text-xl text-gray-200 hero-subtitle max-w-2xl mx-auto"
            initial="hidden"
            animate="show"
            variants={titleVariants}
            custom={2}
          >
            用代码与影像塑造沉浸式体验，构建超出屏幕的叙事空间。
          </motion.p>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { delay: 1.4 } }}
            className="mt-8"
          >
            <a href="#projects" className="px-6 py-3 glass rounded-lg inline-block">进入世界</a>
          </motion.div>
        </div>
      </div>
      <div className="pointer-trail" id="pointer-trail"></div>
    </section>
  );
}
