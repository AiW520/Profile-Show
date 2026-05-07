"use client";
import React from 'react';
import { Canvas } from '@react-three/fiber';

function RotatingBox() {
  return (
    <mesh rotation={[0.4, 0.2, 0] as any}>
      <boxGeometry args={[1.6, 1.6, 1.6]} />
      <meshStandardMaterial color="#6d28d9" metalness={0.6} roughness={0.2} />
    </mesh>
  );
}

export default function ProjectScene({ className }: { className?: string }) {
  return (
    <div className={className} style={{ width: '100%', height: 360 }}>
      <Canvas camera={{ position: [0, 0, 4] }} eventSource={typeof window !== 'undefined' ? document.body : undefined}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 5, 5]} intensity={0.8} />
        <RotatingBox />
      </Canvas>
    </div>
  );
}
