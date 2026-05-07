'use client';
import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { usePathname } from 'next/navigation';

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  enter: { opacity: 1, y: 0, transition: { duration: 0.9, ease: 'easeOut' } },
  exit: { opacity: 0, y: -10, transition: { duration: 0.6, ease: 'easeInOut' } }
};

export default function MotionLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [paddingTop, setPaddingTop] = useState<number>(0);

  useEffect(() => {
    const update = () => {
      try {
        const hdr = document.querySelector('header');
        if (hdr instanceof HTMLElement) {
          // 增加一点额外间距，避免紧贴 header
          const h = Math.ceil(hdr.getBoundingClientRect().height) + 16;
          setPaddingTop(h);
        } else {
          setPaddingTop(0);
        }
      } catch (e) {
        setPaddingTop(0);
      }
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={pathname}
        initial="initial"
        animate="enter"
        exit="exit"
        variants={pageVariants}
        style={{ minHeight: '100vh', paddingTop }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
