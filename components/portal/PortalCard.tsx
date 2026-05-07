"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { getPerformanceHints } from '@/lib/performance';
import { gsap } from 'gsap';

type Props = {
  title: string;
  subtitle?: string;
  href: string;
  media?: string;
};

export default function PortalCard({ title, subtitle, href }: Props) {
  const router = useRouter();

  function handleClick(e: React.MouseEvent) {
    const target = e.currentTarget as HTMLElement;
    const rect = target.getBoundingClientRect();
    const hints = typeof window !== 'undefined' ? getPerformanceHints() : { reducedMotion: false, saveData: false, slowConnection: false, isLowEndDevice: false };
    const overlay = document.createElement('div');
    overlay.style.position = 'fixed';
    overlay.style.left = `${rect.left}px`;
    overlay.style.top = `${rect.top}px`;
    overlay.style.width = `${rect.width}px`;
    overlay.style.height = `${rect.height}px`;
    overlay.style.borderRadius = getComputedStyle(target).borderRadius || '12px';
    overlay.style.zIndex = '9999';
    overlay.style.background = 'linear-gradient(90deg, rgba(79,70,229,0.08), rgba(139,92,246,0.04))';
    // 在低性能或用户偏好减少动画时，禁用重模糊以保持清晰度
    if (hints.reducedMotion || hints.isLowEndDevice || hints.saveData || hints.slowConnection) {
      overlay.style.backdropFilter = 'none';
      overlay.style.background = 'linear-gradient(90deg, rgba(79,70,229,0.04), rgba(139,92,246,0.02))';
    } else {
      overlay.style.backdropFilter = 'blur(4px)';
    }
    overlay.style.opacity = '1';
    overlay.style.transition = 'opacity 0.3s ease';
    document.body.appendChild(overlay);

    gsap.to(overlay, {
      duration: 0.85,
      left: 0,
      top: 0,
      width: '100%',
      height: '100%',
      borderRadius: 0,
      ease: 'power3.inOut',
      onComplete: () => {
        router.push(href);

        // 在路由切换并渲染新页面后淡出并移除 overlay，避免模糊残留
        setTimeout(() => {
          gsap.to(overlay, {
            duration: 0.32,
            opacity: 0,
            ease: 'power1.out',
            onComplete: () => {
              if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
            }
          });
        }, 420);
      }
    });
  }

  return (
    <motion.button
      onClick={handleClick}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
      className="portal-card glass p-6 rounded-2xl w-80 h-52 flex flex-col justify-between items-start backdrop-blur-sm border border-white/6"
    >
      <div className="text-sm text-zinc-300">{subtitle}</div>
      <h3 className="text-2xl font-semibold neon">{title}</h3>
      <div className="mt-2 opacity-80 text-sm">Explore →</div>
    </motion.button>
  );
}
