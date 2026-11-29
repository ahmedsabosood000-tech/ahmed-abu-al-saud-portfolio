'use client';

import { useLanguage } from '@/context/LanguageContext';
import { Sparkles } from 'lucide-react';

export default function MotionGraphics() {
  const { t } = useLanguage();

  const projects = [
    {
      title: 'Kinetic Typography Campaign',
      desc: 'High-energy motion graphics for a global advertising campaign featuring dynamic typography and abstract particle effects.',
      tags: ['After Effects', 'Cinema 4D', 'Redshift'],
      accent: 'group-hover:border-purple-500/50',
    },
    {
      title: 'Brand Identity Animation Suite',
      desc: 'Comprehensive motion design system including logo animations, UI micro-interactions, and social media motion templates.',
      tags: ['Figma', 'After Effects', 'Lottie'],
      accent: 'group-hover:border-purple-500/50',
    },
    {
      title: '3D Product Visualization',
      desc: 'Photorealistic 3D product renders with cinematic lighting and animation for e-commerce and advertising use.',
      tags: ['Blender', 'Octane', 'Substance Painter'],
      accent: 'group-hover:border-purple-500/50',
    },
    {
      title: 'Explainer Video Series',
      desc: 'Animated explainer videos combining 2D vector animation with 3D elements for complex product explanations.',
      tags: ['Illustrator', 'After Effects', 'Element 3D'],
      accent: 'group-hover:border-purple-500/50',
    },
  ];

  return (
    <section id="motion-graphics" className="relative py-28 bg-black text-white overflow-hidden border-t border-zinc-900">
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[500px] h-[500px] bg-purple-900/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded border border-purple-500/30 bg-purple-950/20 backdrop-blur-md mb-6">
            <Sparkles className="w-3.5 h-3.5 text-purple-400" />
            <span className="text-xs uppercase tracking-widest text-purple-300 font-mono">
              {t('motion_badge')}
            </span>
          </div>
          <h2 className="text-4xl sm:text-6xl font-bold tracking-tight text-white mb-4">
            {t('motion_title')}
          </h2>
          <p className="text-lg sm:text-xl text-zinc-400 leading-relaxed">
            {t('motion_subtitle')}
          </p>
        </div>

        {/* Works Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className={`group relative p-8 rounded-3xl border border-zinc-800/80 bg-zinc-950/60 backdrop-blur-xl overflow-hidden hover:-translate-y-1 transition-all duration-300 ${project.accent}`}
            >
              {/* Decorative gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

              {/* Content */}
              <div className="relative z-10">
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 group-hover:text-purple-300 transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm sm:text-base text-zinc-400 leading-relaxed mb-6">
                  {project.desc}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-zinc-800/80">
                  {project.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="text-[10px] font-mono px-2.5 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-purple-300/70"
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
