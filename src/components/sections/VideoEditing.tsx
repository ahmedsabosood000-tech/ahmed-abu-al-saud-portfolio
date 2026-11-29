'use client';

import { useLanguage } from '@/context/LanguageContext';
import { Film, Sparkles, PlayCircle, MonitorPlay } from 'lucide-react';

export default function VideoEditing() {
  const { t } = useLanguage();

  const reelItems = [
    {
      title: 'Commercial Automotive Edit',
      desc: 'A 60-second high-tempo automotive launch spot with seamless multi-cam editing and immersive sound design.',
      tags: ['4K DCI', 'ProRes', 'ACES Color'],
    },
    {
      title: 'Music Video Director\'s Cut',
      desc: 'Multi-location narrative music video featuring dynamic transitions, speed ramps, and custom color grading.',
      tags: ['CinemaDNG', 'DaVinci', 'Sound Mix'],
    },
    {
      title: 'Brand Documentary Short Film',
      desc: 'Full post-production of a 12-minute branded documentary for international distribution, mixed in 5.1 surround sound.',
      tags: ['HDR', '5.1 Audio', 'Multi-Cam'],
    },
  ];

  return (
    <section id="video-editing" className="relative py-28 bg-black text-white overflow-hidden border-t border-zinc-900">
      <div className="absolute top-20 left-0 w-96 h-96 bg-amber-900/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-amber-500/30 bg-amber-950/20 backdrop-blur-md mb-4">
            <Film className="w-3.5 h-3.5 text-amber-400" />
            <span className="text-xs uppercase tracking-widest text-amber-300 font-mono">
              {t('video_badge')}
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white mb-4">
            {t('video_title')}
          </h2>
          <p className="text-base sm:text-lg text-zinc-400 leading-relaxed">
            {t('video_subtitle')}
          </p>
        </div>

        {/* Featured Video Embed Placeholder */}
        <div className="relative max-w-4xl mx-auto rounded-3xl overflow-hidden border border-zinc-800 bg-gradient-to-br from-amber-900/20 via-zinc-900/80 to-black mb-16">
          <div className="aspect-video flex flex-col items-center justify-center p-8 text-center">
            <PlayCircle className="w-16 h-16 text-amber-400/80 mb-4" />
            <h3 className="text-lg font-bold text-white mb-2">
              {t('video_player_placeholder')}
            </h3>
            <p className="text-sm text-zinc-400 max-w-md font-mono">
              {t('video_replace_tip')}
            </p>
            <div className="mt-4 px-3 py-1 rounded-full bg-black/60 border border-zinc-700 text-[10px] font-mono text-zinc-400">
              {t('video_res_tag')}
            </div>
          </div>
          {/* Bottom progress track decoration */}
          <div className="h-1 bg-zinc-900">
            <div className="h-full w-[40%] bg-gradient-to-r from-amber-500 to-amber-600 rounded-full" />
          </div>
        </div>

        {/* Video Works Breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reelItems.map((item, idx) => (
            <div
              key={idx}
              className="group p-6 rounded-2xl border border-zinc-800/80 bg-zinc-950/60 hover:border-amber-500/40 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <MonitorPlay className="w-4 h-4 text-amber-400" />
                  <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500">
                    Reel {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-amber-300 transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed mb-4">
                  {item.desc}
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5 pt-4 border-t border-zinc-900">
                {item.tags.map((tag, tIdx) => (
                  <span
                    key={tIdx}
                    className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-amber-300/70"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
