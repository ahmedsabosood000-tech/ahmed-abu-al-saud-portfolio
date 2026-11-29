'use client';

import dynamic from 'next/dynamic';
import { useLanguage } from '@/context/LanguageContext';
import { Box, Sparkles, Move } from 'lucide-react';

const CrystalScene = dynamic(() => import('@/components/3d/CrystalScene'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center">
      <div className="w-10 h-10 rounded-full border-2 border-cyan-500/20 border-t-cyan-500 animate-spin" />
    </div>
  ),
});

export default function ThreeDDesign() {
  const { t } = useLanguage();

  return (
    <section id="3d-design" className="relative py-28 bg-zinc-950 text-white overflow-hidden border-t border-zinc-900">
      <div className="absolute top-20 left-10 w-96 h-96 bg-cyan-900/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-950/20 backdrop-blur-md mb-4">
            <Box className="w-3.5 h-3.5 text-cyan-400" />
            <span className="text-xs uppercase tracking-widest text-cyan-300 font-mono">
              {t('threed_badge')}
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white mb-4">
            {t('threed_title')}
          </h2>
          <p className="text-base sm:text-lg text-zinc-400 leading-relaxed">
            {t('threed_subtitle')}
          </p>
        </div>

        {/* Large Interactive 3D Crystal Showcase */}
        <div className="relative max-w-4xl mx-auto h-[420px] sm:h-[500px] rounded-3xl overflow-hidden border border-zinc-800 bg-gradient-to-b from-zinc-900/60 to-black backdrop-blur-xl mb-12 group">
          <div className="absolute inset-0 z-0">
            <CrystalScene />
          </div>

          <div className="absolute top-6 left-6 z-10 px-3 py-1 rounded-full bg-black/60 border border-zinc-800 backdrop-blur-md text-xs font-mono text-cyan-300">
            Interactive WebGL CGI Viewport
          </div>

          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex items-center gap-2 px-4 py-2 rounded-xl bg-black/70 backdrop-blur-md border border-zinc-800/80 pointer-events-none">
            <Move className="w-4 h-4 text-cyan-400 animate-pulse" />
            <span className="text-xs font-mono text-zinc-300">
              {t('threed_canvas_hint')}
            </span>
          </div>
        </div>

        {/* 3D Specialization Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: 'Photorealistic Product CGI',
              desc: 'High-end cosmetic and luxury watch 3D renders with studio lighting and micro-surface displacement textures.',
            },
            {
              title: 'Architectural Visualization',
              desc: 'Exterior and interior architectural visualization with realistic daylight simulation and atmospheric fog.',
            },
            {
              title: 'Stylized Character & Asset Design',
              desc: 'Game-ready assets, hard-surface sci-fi props, and procedural shaders optimized for real-time rendering.',
            },
          ].map((item, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl border border-zinc-800/80 bg-zinc-950/60 hover:border-cyan-500/40 transition-colors"
            >
              <h3 className="text-base font-bold text-white mb-2">{item.title}</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
