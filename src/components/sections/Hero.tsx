'use client';

import { useLanguage } from '@/context/LanguageContext';
import { ArrowRight, ChevronDown } from 'lucide-react';
import dynamic from 'next/dynamic';
import ThreeErrorBoundary from '@/components/common/ThreeErrorBoundary';

const HeroScene = dynamic(() => import('@/components/3d/HeroScene'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center">
      <div className="w-16 h-16 rounded-full border-4 border-zinc-800/20 border-t-zinc-800 animate-spin" />
    </div>
  ),
});

export default function Hero() {
  const { t, dir } = useLanguage();

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
      {/* 3D WebGL Background Canvas */}
      <div className="absolute inset-0 z-0">
        <ThreeErrorBoundary>
          <HeroScene />
        </ThreeErrorBoundary>
      </div>

      {/* Atmospheric glow overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-black/40 to-black pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-zinc-900/10 rounded-full blur-[180px] pointer-events-none" />

      {/* Hero Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 sm:px-10 text-center flex flex-col items-center pt-24 sm:pt-0">
        {/* Main Headline */}
        <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-bold tracking-tighter text-white mb-2 leading-[0.9]">
          <span className="block">{t('hero_title_1')}</span>
          <span className="block bg-clip-text text-transparent bg-gradient-to-r from-white via-zinc-200 to-zinc-400">{t('hero_title_2')}</span>
        </h1>

        <p className="text-xs sm:text-sm uppercase tracking-[0.3em] text-zinc-400 font-semibold my-6">
          {t('hero_tag')}
        </p>

        <p className="text-base sm:text-lg text-zinc-300 max-w-2xl mx-auto font-light leading-relaxed">
          {t('hero_description')}
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-4 mt-10">
          <a
            href="#work"
            className="px-8 py-3.5 bg-white text-black text-xs font-bold tracking-widest uppercase hover:bg-zinc-200 transition-colors"
          >
            {t('hero_btn_explore')}
          </a>
          <a
            href="#contact"
            className="px-8 py-3.5 border border-zinc-700 text-zinc-300 text-xs font-bold tracking-widest uppercase hover:border-white hover:text-white transition-colors"
          >
            {t('hero_btn_contact')}
          </a>
        </div>

        {/* Specializations Grid */}
        <div className="mt-16 pt-10 grid grid-cols-2 sm:grid-cols-4 gap-4 w-full max-w-4xl border-t border-zinc-900">
          {[
            { label: t('discipline_video') },
            { label: t('discipline_motion') },
            { label: t('discipline_story') },
            { label: t('discipline_content') },
          ].map((item, idx) => (
            <div
              key={idx}
              className="p-4 rounded bg-zinc-950/40 border border-zinc-900 text-center hover:border-zinc-700 transition-colors"
            >
              <div className="text-[11px] font-medium text-zinc-400 uppercase tracking-wider">{item.label}</div>
            </div>
          ))}
        </div>

        {/* Scroll Indicator */}
        <a
          href="#work"
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-zinc-600 hover:text-zinc-400 transition-colors"
        >
          <span className="text-[9px] uppercase font-medium tracking-[0.2em]">{t('hero_scroll')}</span>
          <ChevronDown className="w-4 h-4 animate-bounce" />
        </a>
      </div>
    </section>
  );
}
