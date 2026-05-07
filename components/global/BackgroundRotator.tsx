"use client";
import React, { useEffect, useState } from 'react';

const images = ['/Static/壁纸2.png', '/Static/壁纸1.png', '/Static/14.png'];

export default function BackgroundRotator() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setIndex((i) => (i + 1) % images.length);
    }, 6000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="bg-rotator pointer-events-none fixed inset-0 -z-30">
      {images.map((src, i) => (
        <div
          key={src}
          className={`bg-image absolute inset-0 transition-opacity duration-1200 ${i === index ? 'opacity-100 scale-100' : 'opacity-0 scale-105'}`}
          style={{ backgroundImage: `url(${src})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
        />
      ))}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
    </div>
  );
}
