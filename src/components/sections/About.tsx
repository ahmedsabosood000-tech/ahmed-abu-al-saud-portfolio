'use client';

import dynamic from 'next/dynamic';
import { useLanguage } from '@/context/LanguageContext';
import { Layers, Users, Clock, Award } from 'lucide-react';

const AboutScene = dynamic(() => import('@/components/3d/AboutScene'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center">
      <div className="w-10 h-10 rounded-full border-2 border-zinc-700 border-t-white animate-spin" />
    </div>
  ),
});

export default function About() {
  const { t, dir } = useLanguage();

  const software = [
    { name: 'Adobe Premiere Pro', desc: 'Narrative Editing, Pacing & Post-Production' },
    { name: 'Adobe After Effects', desc: 'Motion Graphics, VFX & Kinetic Typography' },
    { name: 'Adobe Photoshop', desc: 'Creative Manipulation, Posters & Key Visuals' },
    { name: 'DaVinci Resolve', desc: 'Color Grading, Finishing & Mastering' },
  ];

  const stats = [
    { num: '5+', label: 'Years Experience', icon: Clock },
    { num: '100+', label: 'Projects Completed', icon: Layers },
    { num: '40+', label: 'Brands & Clients', icon: Users },
    { num: '100%', label: 'Visual Quality Dedication', icon: Award },
  ];

  return (
    <section id="about" className="relative py-32 bg-black text-white overflow-hidden border-t border-zinc-900">
      {/* Background subtle graphite lighting */}
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-zinc-900/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10">
        {/* Section Header */}
        <div className="text-center max-w-4xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded border border-zinc-800 bg-zinc-950/80 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-white" />
            <span className="text-[10px] uppercase tracking-[0.25em] text-zinc-400 font-mono">
              ABOUT AHMED
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white mb-6 uppercase">
            {t('about_headline')}
          </h2>
          <div className="w-16 h-[2px] bg-white/40 mx-auto" />
        </div>

        {/* Main Grid: 3D interactive object + Bio */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24">
          {/* 3D Scene Interactive Viewport */}
          <div className="lg:col-span-5 h-[400px] sm:h-[480px] relative border border-zinc-800 bg-zinc-950/80 overflow-hidden group">
            <div className="absolute inset-0 z-0">
              <AboutScene />
            </div>
            {/* Overlay hint */}
            <div className="absolute bottom-4 left-4 right-4 z-10 flex items-center justify-between pointer-events-none px-4 py-2 bg-black/80 border border-zinc-800/80 backdrop-blur-md">
              <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest">
                Interactive Chrome Core
              </span>
              <span className="text-[9px] uppercase font-mono px-2 py-0.5 border border-zinc-700 text-zinc-300">
                Live 3D
              </span>
            </div>
          </div>

          {/* Text and philosophy */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="p-8 sm:p-12 border border-zinc-800/80 bg-zinc-950/80">
              <span className="text-[10px] font-mono tracking-[0.3em] text-zinc-500 uppercase block mb-3">
                {t('brand_title')}
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-white mb-6 tracking-tight">
                {t('brand_name')}
              </h3>

              <div className="space-y-4 text-zinc-300 text-base leading-relaxed font-light">
                <p className="border-l-2 border-white/60 pl-4 rtl:border-l-0 rtl:border-r-2 rtl:pl-0 rtl:pr-4">
                  {t('about_description')}
                </p>
                <p className="text-zinc-400 text-sm leading-relaxed">
                  Every project is treated as an opportunity to craft something distinctive. By blending technical mastery in editing and design with deep storytelling intuition, Ahmed produces high-impact visuals engineered to capture audiences and define brands.
                </p>
              </div>

              {/* Software Showcase */}
              <div className="mt-10 pt-8 border-t border-zinc-900">
                <h4 className="text-[11px] uppercase font-mono tracking-[0.25em] text-zinc-400 mb-5">
                  {t('about_skills_title')}
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {software.map((sw, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 bg-black border border-zinc-800/80 hover:border-zinc-600 transition-colors"
                    >
                      <div className="text-xs font-bold text-white tracking-wide">{sw.name}</div>
                      <div className="text-[10px] text-zinc-400 font-mono mt-0.5">{sw.desc}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div
                key={idx}
                className="p-6 sm:p-8 border border-zinc-800/80 bg-zinc-950 text-center relative overflow-hidden group hover:border-zinc-600 transition-all duration-300"
              >
                <div className="inline-flex p-2.5 bg-zinc-900 border border-zinc-800 text-zinc-300 mb-4 group-hover:text-white transition-colors">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-mono mb-1">
                  {stat.num}
                </div>
                <div className="text-xs text-zinc-400 font-medium uppercase tracking-wider">
                  {stat.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
