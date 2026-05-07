"use client";
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { projects } from '@/lib/projects';

export default function PortfolioGrid() {
  return (
    <section id="portfolio" className="py-20 bg-gradient-to-b from-black/60 to-transparent">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl text-white font-bold mb-8">作品集 — 精选项目</h2>
        <p className="text-gray-300 mb-8 max-w-3xl">这些项目展示了我对实时渲染、交互与生成式视觉的理解与实践。每一个都将技术与叙事结合，追求视觉和感知上的冲击力。</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p) => (
            <Link key={p.id} href={`/projects/${p.id}`} className="group">
              <motion.article
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.995 }}
                transition={{ type: 'spring', stiffness: 260, damping: 26 }}
                className="group rounded-2xl overflow-hidden border border-white/5 relative h-56"
                style={{ backgroundImage: `linear-gradient(180deg, rgba(7,7,12,0.18), rgba(3,3,6,0.28)), url(${p.background || p.thumbnail})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
              >
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/40 opacity-90 pointer-events-none" />
                <div className="absolute left-6 right-6 bottom-6">
                  <h3 className="text-xl text-white font-semibold drop-shadow-md">{p.title}</h3>
                  <p className="mt-2 text-gray-200 text-sm max-w-[90%] leading-relaxed">{p.description}</p>
                  <div className="mt-3 flex gap-2 text-xs text-gray-300 flex-wrap">
                    {p.tags.map((tag) => (
                      <span key={tag} className="px-2 py-1 bg-white/5 rounded">{tag}</span>
                    ))}
                  </div>
                </div>
              </motion.article>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
