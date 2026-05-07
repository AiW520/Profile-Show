import './globals.css';
import React from 'react';
import Providers from '@/components/global/Providers';
import Header from '@/components/global/Header';
import Particles from '@/components/global/Particles';
import PointerTrail from '@/components/global/PointerTrail';
import MotionLayout from '@/components/global/MotionLayout';
import PseudoDynamicBackground from '@/components/global/PseudoDynamicBackground';

export const metadata = {
  title: 'Profile — [Your Name]',
  description: '沉浸式个人品牌展示',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body>
        <Providers>
          <Particles />
          <PseudoDynamicBackground />
          <Header />
          <PointerTrail />
          <MotionLayout>{children}</MotionLayout>
        </Providers>
      </body>
    </html>
  );
}
