'use client';

import { useLanguage } from '@/context/LanguageContext';
import { Film, Clapperboard, Sparkles, Layers, Box, Compass, ArrowRight } from 'lucide-react';

export default function Services() {
  const { t, dir } = useLanguage();

  const servicesList = [
    {
      id: 'video',
      icon: Film,
      title: t('service_video_title'),
      desc: t('service_video_desc'),
      tags: ['Premiere Pro', 'DaVinci Resolve', 'ACES Color', 'Sound Mix'],
      gradient: 'from-amber-500/20 via-orange-500/10 to-transparent',
      borderColor: 'group-hover:border-amber-500/50',
      iconColor: 'text-amber-400',
      badge: 'Editorial & Grade',
    },
    {
      id: 'motion',
      icon: Clapperboard,
      title: t('service_motion_title'),
      desc: t('service_motion_desc'),
      tags: ['After Effects', 'Cavalry', 'Kinetic Type', 'Logo Reveal'],
      gradient: 'from-purple-500/20 via-pink-500/10 to-transparent',
      borderColor: 'group-hover:border-purple-500/50',
      iconColor: 'text-purple-400',
      badge: 'Kinetic & VFX',
    },
    {
      id: 'graphic',
      icon: Layers,
      title: t('service_graphic_title'),
      desc: t('service_graphic_desc'),
      tags: ['Brand Identity', 'Custom Typography', 'Print & Editorial', 'Key Visuals'],
      gradient: 'from-emerald-500/20 via-teal-500/10 to-transparent',
      borderColor: 'group-hover:border-emerald-500/50',
      iconColor: 'text-emerald-400',
      badge: 'Identity & Print',
    },
    {
      id: '3d',
      icon: Box,
      title: t('service_3d_title'),
      desc: t('service_3d_desc'),
      tags: ['Cinema 4D', 'Blender', 'Octane / Redshift', 'PBR Shading'],
      gradient: 'from-cyan-500/20 via-blue-500/10 to-transparent',
      borderColor: 'group-hover:border-cyan-500/50',
      iconColor: 'text-cyan-400',
      badge: 'CGI & Environments',
    },
    {
      id: 'direction',
      icon: Compass,
      title: t('service_direction_title'),
      desc: t('service_direction_desc'),
      tags: ['Visual Lookdev', 'Campaign Supervision', 'Creative Strategy', 'Moodboards'],
      gradient: 'from-rose-500/20 via-red-500/10 to-transparent',
      borderColor: 'group-hover:border-rose-500/50',
      iconColor: 'text-rose-400',
      badge: 'Art Direction',
    },
  ];

  return (
    <section id="services" className="relative py-28 bg-black text-white overflow-hidden border-t border-zinc-900">
      {/* Background ambient spots */}
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-purple-900/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[400px] h-[400px] bg-blue-900/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-purple-500/30 bg-purple-950/20 backdrop-blur-md mb-4">
            <Sparkles className="w-3.5 h-3.5 text-purple-400" />
            <span className="text-xs uppercase tracking-widest text-purple-300 font-mono">
              {t('services_badge')}
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white mb-4">
            {t('services_title')}
          </h2>
          <p className="text-base sm:text-lg text-zinc-400 leading-relaxed">
            {t('services_subtitle')}
          </p>
        </div>

        {/* Services Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesList.map((service, idx) => {
            const Icon = service.icon;
            return (
              <div
                key={service.id}
                className={`group relative rounded-3xl p-8 border border-zinc-800/80 bg-zinc-950/70 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5 ${service.borderColor} ${
                  idx === 4 ? 'md:col-span-2 lg:col-span-1' : ''
                }`}
              >
                {/* Subtle top corner gradient */}
                <div
                  className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`}
                />

                <div className="relative z-10 flex flex-col h-full justify-between">
                  <div>
                    {/* Top Row: Icon + Badge */}
                    <div className="flex items-center justify-between mb-6">
                      <div className="p-3.5 rounded-2xl bg-zinc-900 border border-zinc-800 group-hover:scale-110 transition-transform duration-300">
                        <Icon className={`w-6 h-6 ${service.iconColor}`} />
                      </div>
                      <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-zinc-900/80 border border-zinc-800 text-zinc-400">
                        {service.badge}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-bold text-white mb-3 group-hover:text-purple-200 transition-colors">
                      {service.title}
                    </h3>

                    {/* Description */}
                    <p className="text-sm text-zinc-400 leading-relaxed mb-6">
                      {service.desc}
                    </p>
                  </div>

                  {/* Tags */}
                  <div>
                    <div className="flex flex-wrap gap-1.5 pt-4 border-t border-zinc-900">
                      {service.tags.map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className="text-[11px] font-mono px-2.5 py-0.5 rounded-md bg-zinc-900 text-zinc-400 border border-zinc-800/60"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <a
                      href="#contact"
                      className="mt-6 inline-flex items-center gap-2 text-xs font-semibold text-purple-400 hover:text-purple-300 transition-colors group-hover:underline"
                    >
                      <span>{t('nav_cta')}</span>
                      <ArrowRight className={`w-3.5 h-3.5 transition-transform ${dir === 'rtl' ? 'rotate-180' : ''}`} />
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
