import React from 'react';
import Hero from '@/components/hero/Hero';
import PortfolioGrid from '@/components/portfolio/PortfolioGrid';
import Gallery from '@/components/gallery/Gallery';
import AboutScroller from '@/components/about/AboutScroller';
import InteractiveSphere from '@/components/interactive/InteractiveSphere';

export default function CreativeHome() {
  return (
    <>
      <div id="creative-home">
        <Hero />
      </div>

      <PortfolioGrid />

      <Gallery />

      <section id="about">
        <AboutScroller />
      </section>

      <InteractiveSphere />

      <footer id="contact" className="py-20 text-center">
        <div className="max-w-3xl mx-auto">
          <h3 className="text-3xl font-semibold neon">Ready to Collaborate?</h3>
          <p className="mt-4">Email: <a href="mailto:3029956183@qq.com" className="underline">3029956183@qq.com</a></p>
        </div>
      </footer>
    </>
  );
}
