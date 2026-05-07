'use client';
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
