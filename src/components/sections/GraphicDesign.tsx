'use client';

import { useLanguage } from '@/context/LanguageContext';
import { Layers, Sparkles, Eye } from 'lucide-react';

export default function GraphicDesign() {
  const { t } = useLanguage();

  const works = [
    {
      title: 'Complete Corporate Brand Identity',
      desc: 'Logo system, color palette, bilingual typography, business stationery, brand guidelines document, and social media kit.',
      tags: ['Illustrator', 'InDesign', 'Brand Guide'],
      accent: 'group-hover:border-emerald-500/50',
    },
    {
      title: 'Editorial & Luxury Publication Design',
      desc: '48-page luxury catalog with custom layouts, foil treatments, and photographic styling direction for high-end real estate.',
      tags: ['InDesign', 'Photoshop', 'Print-Ready'],
      accent: 'group-hover:border-teal-500/50',
    },
    {
      title: 'Event Campaign Poster Series',
      desc: 'Multilingual campaign poster series with hand-crafted typography, illustration integration, and large-format production-ready output.',
      tags: ['Photoshop', 'Custom Type', 'A0 / Billboard'],
      accent: 'group-hover:border-lime-500/50',
    },
    {
      title: 'Social Media Design System & Templates',
      desc: 'Modular social media templates with unified grid logic, dual-language layouts, and animation-ready component exports.',
      tags: ['Figma', 'Illustrator', 'Lottie Export'],
      accent: 'group-hover:border-green-500/50',
    },
  ];

  return (
    <section id="graphic-design" className="relative py-28 bg-black text-white overflow-hidden border-t border-zinc-900">
      <div className="absolute top-10 right-20 w-96 h-96 bg-emerald-900/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-950/20 backdrop-blur-md mb-4">
            <Layers className="w-3.5 h-3.5 text-emerald-400" />
            <span className="text-xs uppercase tracking-widest text-emerald-300 font-mono">
              {t('graphic_badge')}
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white mb-4">
            {t('graphic_title')}
          </h2>
          <p className="text-base sm:text-lg text-zinc-400 leading-relaxed">
            {t('graphic_subtitle')}
          </p>
        </div>

        {/* Works Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {works.map((item, idx) => (
            <div
              key={idx}
              className={`group relative rounded-3xl border border-zinc-800/80 bg-zinc-900/50 backdrop-blur-xl overflow-hidden transition-all duration-300 hover:-translate-y-1 ${item.accent}`}
            >
              {/* Visual Placeholder */}
              <div className="aspect-[4/3] bg-gradient-to-br from-emerald-900/30 via-zinc-900/60 to-black flex flex-col items-center justify-center text-center p-6 border-b border-zinc-800/80">
                <Eye className="w-8 h-8 text-emerald-400/60 mb-2" />
                <span className="text-sm font-bold text-white mb-1">
                  [High-Resolution Design Preview]
                </span>
                <span className="text-xs text-zinc-400 font-mono max-w-xs">
                  [Replace with your exported artwork or Behance/Dribbble embed]
                </span>
              </div>

              {/* Card Body */}
              <div className="p-6">
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-emerald-300 transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed mb-4">
                  {item.desc}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-zinc-800/80">
                  {item.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-950 border border-zinc-800 text-emerald-300/70"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
