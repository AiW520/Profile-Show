 'use client';
import React, { useRef, useEffect } from 'react';
import { getPerformanceHints } from '../../lib/performance';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const vertex = `
varying vec2 vUv;
void main(){
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0);
}
`;

const fragment = `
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
`;

function useMouseUniform() {
  const mouseRef = useRef({ x: 0, y: 0 });
  useEffect(() => {
    const hints = getPerformanceHints();
    if (hints.reducedMotion || hints.saveData || hints.isLowEndDevice || hints.slowConnection) return;

    const onMove = (e: PointerEvent) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = window.innerHeight - e.clientY;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);
  return mouseRef;
}

function Plane() {
  const ref = useRef<any>();
  const mouse = useMouseUniform();
  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.material.uniforms.u_time.value += delta;
      // read latest mouse from ref to avoid rerenders on every pointer event
      ref.current.material.uniforms.u_mouse.value.x = mouse.current ? mouse.current.x : 0;
      ref.current.material.uniforms.u_mouse.value.y = mouse.current ? mouse.current.y : 0;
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
    <Canvas className="absolute inset-0 -z-20" camera={{ position: [0, 0, 1] }} eventSource={typeof window !== 'undefined' ? document.body : undefined}>
      <ambientLight intensity={0.6} />
      <Plane />
    </Canvas>
  );
}
