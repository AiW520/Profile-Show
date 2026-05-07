"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const [isHome, setIsHome] = useState(false);

  useEffect(() => {
    // Prefer next/navigation pathname, but fall back to window.location for robustness
    let p = pathname;
    if (!p && typeof window !== 'undefined') p = window.location.pathname || '/';
    if (typeof p === 'string') {
      // normalize trailing slash (keep root '/')
      const norm = p.endsWith('/') && p.length > 1 ? p.slice(0, -1) : p;
      setIsHome(norm === '/');
    } else {
      setIsHome(false);
    }
  }, [pathname]);
  return (
    <header className="fixed inset-x-4 top-4 z-50 pointer-events-auto">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between bg-black/40 backdrop-blur-md rounded-2xl px-4 py-2">
          <div className="flex items-center gap-3">
            <div className="text-white font-extrabold text-lg">个人品牌<span className="text-indigo-400">·</span></div>
            <div className="hidden sm:block text-sm text-gray-300">现象级作品展示</div>
          </div>
          <nav className="hidden md:flex gap-6 items-center">
            {isHome ? (
              <>
                <Link href="/creative" className="text-gray-200 hover:text-white">创意视觉</Link>
                <Link href="/personal-brand" className="text-gray-200 hover:text-white">个人品牌</Link>
                <Link href="/project-works" className="text-gray-200 hover:text-white">项目创作</Link>
              </>
            ) : (
              <>
                <Link href="/" className="text-gray-200 hover:text-white">首页</Link>
                <Link href="/project-works" className="text-gray-200 hover:text-white">作品集</Link>
                <Link href="/creative" className="text-gray-200 hover:text-white">画廊</Link>
                <Link href="/#about" className="text-gray-200 hover:text-white">关于</Link>
                <Link href="/#contact" className="text-gray-200 hover:text-white">联系</Link>
              </>
            )}
          </nav>

          <button
            className="md:hidden text-gray-200"
            onClick={() => setOpen((v) => !v)}
            aria-label="menu"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M4 6H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M4 12H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M4 18H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="md:hidden mt-3">
            <div className="bg-black/50 backdrop-blur-md rounded-2xl p-4 flex flex-col gap-3">
              {isHome ? (
                <>
                  <Link href="/creative" onClick={() => setOpen(false)} className="text-gray-200">创意视觉</Link>
                  <Link href="/personal-brand" onClick={() => setOpen(false)} className="text-gray-200">个人品牌</Link>
                  <Link href="/project-works" onClick={() => setOpen(false)} className="text-gray-200">项目创作</Link>
                </>
              ) : (
                <>
                  <Link href="/" onClick={() => setOpen(false)} className="text-gray-200">首页</Link>
                  <Link href="/project-works" onClick={() => setOpen(false)} className="text-gray-200">作品集</Link>
                  <Link href="/creative" onClick={() => setOpen(false)} className="text-gray-200">画廊</Link>
                  <Link href="/#about" onClick={() => setOpen(false)} className="text-gray-200">关于</Link>
                  <Link href="/#contact" onClick={() => setOpen(false)} className="text-gray-200">联系</Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
