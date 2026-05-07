'use client'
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
