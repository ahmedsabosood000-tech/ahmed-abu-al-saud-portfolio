'use client';

import { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { Sparkles, Layers, Eye, X, ArrowUpRight, Film, Box, Clapperboard, Palette } from 'lucide-react';

interface ProjectItem {
  id: string;
  category: '3d' | 'motion' | 'video' | 'graphic';
  title: string;
  client: string;
  year: string;
  tools: string[];
  role: string;
  summary: string;
  aspect: string;
  accentColor: string;
}

export default function ProjectsGallery() {
  const { t, dir } = useLanguage();
  const [filter, setFilter] = useState<'all' | '3d' | 'motion' | 'video' | 'graphic'>('all');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const projects: ProjectItem[] = [
    {
      id: 'proj-1',
      category: '3d',
      title: 'Futuristic Sci-Fi Spatial Environment',
      client: 'Independent Creative Project',
      year: '2024',
      tools: ['Blender', 'Unreal Engine 5', 'Octane Render', 'Substance 3D'],
      role: '3D Lead Artist & Lighting Director',
      summary:
        'A comprehensive project focusing on concept design, procedural terrain generation, atmospheric volumetric lighting, and high-fidelity 4K rendering.',
      aspect: 'aspect-video',
      accentColor: 'from-purple-600/30 to-indigo-900/40',
    },
    {
      id: 'proj-2',
      category: 'motion',
      title: 'Kinetic Typography & Broadcast Identity',
      client: 'Creative Festival Project',
      year: '2024',
      tools: ['After Effects', 'Cavalry', 'Cinema 4D', 'Illustrator'],
      role: 'Motion Designer & Animator',
      summary:
        'High-energy kinetic title sequence and dynamic broadcast design system developed for a prominent creative festival.',
      aspect: 'aspect-[4/3]',
      accentColor: 'from-pink-600/30 to-purple-900/40',
    },
    {
      id: 'proj-3',
      category: 'video',
      title: 'Automotive Commercial Narrative Edit',
      client: 'Automotive Brand',
      year: '2023',
      tools: ['Premiere Pro', 'DaVinci Resolve', 'iZotope RX'],
      role: 'Senior Editor & Colorist',
      summary:
        'A 60-second national commercial edit with intricate audio sound design, seamless rhythm matching, and custom film-emulation color grading.',
      aspect: 'aspect-video',
      accentColor: 'from-amber-600/30 to-red-900/40',
    },
    {
      id: 'proj-4',
      category: 'graphic',
      title: 'Luxury Brand Identity & Packaging',
      client: 'Boutique Brand',
      year: '2024',
      tools: ['Illustrator', 'InDesign', 'Photoshop', 'Dimension'],
      role: 'Art Director & Graphic Designer',
      summary:
        'Comprehensive visual identity creation, including bilingual typography guidelines, packaging design, and a cohesive digital design system.',
      aspect: 'aspect-[4/3]',
      accentColor: 'from-emerald-600/30 to-teal-900/40',
    },
    {
      id: 'proj-5',
      category: '3d',
      title: 'Photorealistic Luxury Chronograph CGI',
      client: 'Watch Brand',
      year: '2024',
      tools: ['Cinema 4D', 'Redshift', 'Photoshop', 'ACES'],
      role: '3D Lookdev & Material Specialist',
      summary:
        'Microscopic CAD-accurate watch modeling, sapphire crystal dispersion shading, brushed titanium anisotropic textures, and studio lighting setup.',
      aspect: 'aspect-video',
      accentColor: 'from-cyan-600/30 to-blue-900/40',
    },
    {
      id: 'proj-6',
      category: 'video',
      title: 'Documentary Short Film',
      client: 'Independent Production',
      year: '2023',
      tools: ['DaVinci Resolve Studio', 'Premiere Pro'],
      role: 'Post-Production Lead & Editor',
      summary:
        'Full-length festival documentary short featuring multi-camera synchronization, emotional pacing, archival footage restoration, and nuanced color grading.',
      aspect: 'aspect-[4/3]',
      accentColor: 'from-orange-600/30 to-amber-900/40',
    },
  ];

  const filteredProjects =
    filter === 'all' ? projects : projects.filter((p) => p.category === filter);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case '3d':
        return <Box className="w-3.5 h-3.5" />;
      case 'motion':
        return <Clapperboard className="w-3.5 h-3.5" />;
      case 'video':
        return <Film className="w-3.5 h-3.5" />;
      case 'graphic':
        return <Palette className="w-3.5 h-3.5" />;
      default:
        return <Layers className="w-3.5 h-3.5" />;
    }
  };

  return (
    <section id="projects" className="relative py-28 bg-zinc-950 text-white overflow-hidden border-t border-zinc-900">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-purple-500/30 bg-purple-950/20 backdrop-blur-md mb-4">
            <Sparkles className="w-3.5 h-3.5 text-purple-400" />
            <span className="text-xs uppercase tracking-widest text-purple-300 font-mono">
              {t('projects_badge')}
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white mb-4">
            {t('projects_title')}
          </h2>
          <p className="text-base sm:text-lg text-zinc-400 leading-relaxed">
            {t('projects_subtitle')}
          </p>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
            {[
              { key: 'all', label: t('filter_all') },
              { key: '3d', label: t('filter_3d') },
              { key: 'motion', label: t('filter_motion') },
              { key: 'video', label: t('filter_video') },
              { key: 'graphic', label: t('filter_graphic') },
            ].map((btn) => (
              <button
                key={btn.key}
                onClick={() => setFilter(btn.key as typeof filter)}
                className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wide transition-all duration-200 ${
                  filter === btn.key
                    ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/30'
                    : 'bg-zinc-900/80 text-zinc-400 hover:text-white border border-zinc-800'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              onClick={() => setActiveProject(project)}
              className="group cursor-pointer rounded-3xl border border-zinc-800/80 bg-zinc-900/50 backdrop-blur-xl overflow-hidden hover:border-purple-500/50 transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between"
            >
              {/* Visual Placeholder Frame with stylized artwork simulation */}
              <div
                className={`relative w-full ${project.aspect} bg-gradient-to-br ${project.accentColor} flex items-center justify-center overflow-hidden border-b border-zinc-800/80`}
              >
                {/* Visual geometry simulation */}
                <div className="absolute inset-0 flex items-center justify-center opacity-30 group-hover:opacity-60 transition-opacity duration-300">
                  <div className="w-24 h-24 rounded-full border border-white/20 animate-pulse" />
                  <div className="absolute w-40 h-40 rounded-full border border-white/10" />
                </div>

                <div className="z-10 flex flex-col items-center gap-2 text-center px-4">
                  <div className="p-3 rounded-2xl bg-black/60 backdrop-blur-md border border-white/10 text-white group-hover:scale-110 transition-transform">
                    {getCategoryIcon(project.category)}
                  </div>
                  <span className="text-[11px] font-mono uppercase tracking-widest text-zinc-300">
                    [Click to Inspect Showcase]
                  </span>
                </div>

                {/* Category tag */}
                <div className="absolute top-4 left-4 z-10 px-3 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/10 text-[10px] font-mono uppercase tracking-wider text-purple-300">
                  {project.category.toUpperCase()}
                </div>

                {/* Year tag */}
                <div className="absolute top-4 right-4 z-10 px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/10 text-[10px] font-mono text-zinc-400">
                  {project.year}
                </div>
              </div>

              {/* Meta Info */}
              <div className="p-6 flex flex-col justify-between flex-1">
                <div>
                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-purple-300 transition-colors line-clamp-2">
                    {project.title}
                  </h3>
                  <p className="text-xs font-mono text-zinc-400 mb-4">
                    {project.client}
                  </p>
                </div>

                {/* Tool Pills & Action */}
                <div>
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {project.tools.slice(0, 3).map((tool, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-950 border border-zinc-800 text-zinc-400"
                      >
                        {tool}
                      </span>
                    ))}
                    {project.tools.length > 3 && (
                      <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-zinc-950 text-zinc-500">
                        +{project.tools.length - 3}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-zinc-800/80 text-xs text-purple-400 font-semibold group-hover:text-purple-300">
                    <span>{t('project_view_details')}</span>
                    <ArrowUpRight className={`w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${dir === 'rtl' ? 'rotate-[-90deg]' : ''}`} />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Modal Viewer */}
      {activeProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-xl animate-in fade-in duration-200">
          <div className="relative w-full max-w-3xl rounded-3xl border border-zinc-800 bg-zinc-950 p-6 sm:p-8 max-h-[90vh] overflow-y-auto shadow-2xl">
            {/* Close Button */}
            <button
              onClick={() => setActiveProject(null)}
              className="absolute top-6 right-6 p-2 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Content */}
            <div className="flex items-center gap-2 mb-3">
              <span className="px-3 py-1 rounded-full bg-purple-500/20 border border-purple-500/30 text-purple-300 text-xs font-mono uppercase tracking-wider">
                {activeProject.category.toUpperCase()}
              </span>
              <span className="text-xs font-mono text-zinc-500">
                {activeProject.year}
              </span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-2">
              {activeProject.title}
            </h3>
            <p className="text-sm font-mono text-purple-400 mb-6">
              {activeProject.client}
            </p>

            {/* Visual Frame Simulation */}
            <div
              className={`w-full ${activeProject.aspect} rounded-2xl bg-gradient-to-br ${activeProject.accentColor} border border-zinc-800 mb-6 flex flex-col items-center justify-center p-6 text-center`}
            >
              <Eye className="w-8 h-8 text-white/60 mb-2" />
              <div className="text-sm font-bold text-white mb-1">
                [High-Resolution Artwork / Video Embed Placeholder]
              </div>
              <div className="text-xs text-zinc-400 max-w-md font-mono">
                [Replace this container with your exported render, YouTube/Vimeo embed, or WebM video loop]
              </div>
            </div>

            {/* Meta Attributes Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-2xl bg-zinc-900/60 border border-zinc-800/80 mb-6">
              <div>
                <span className="text-[11px] font-mono uppercase text-zinc-500 block mb-1">
                  {t('project_modal_role')}
                </span>
                <span className="text-sm text-zinc-200 font-medium">
                  {activeProject.role}
                </span>
              </div>
              <div>
                <span className="text-[11px] font-mono uppercase text-zinc-500 block mb-1">
                  {t('project_modal_tools')}
                </span>
                <div className="flex flex-wrap gap-1 mt-1">
                  {activeProject.tools.map((tool, idx) => (
                    <span
                      key={idx}
                      className="text-[11px] font-mono px-2 py-0.5 rounded bg-zinc-950 border border-zinc-800 text-purple-300"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Detailed summary */}
            <div className="mb-6">
              <h4 className="text-xs font-mono uppercase tracking-widest text-zinc-400 mb-2">
                {t('project_modal_overview')}
              </h4>
              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                {activeProject.summary}
              </p>
            </div>

            {/* Close CTA */}
            <div className="flex justify-end">
              <button
                onClick={() => setActiveProject(null)}
                className="px-6 py-2.5 rounded-full bg-zinc-800 hover:bg-zinc-700 text-xs font-semibold text-white transition-colors"
              >
                {t('project_modal_close')}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
