'use client';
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
    <Canvas camera={{ position: [0, 0, 2.2] }} eventSource={typeof window !== 'undefined' ? document.body : undefined}>
      <ambientLight intensity={0.9} />
      <Points />
    </Canvas>
  );
}
