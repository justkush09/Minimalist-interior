'use client';

import { useState } from 'react';
import Image from 'next/image';
import { PORTFOLIO_PROJECTS } from '@/lib/sample-data';
import { PortfolioProject, RoomType } from '@/lib/types';
import { ArrowUpRight, X, Sparkles, MapPin } from 'lucide-react';

export default function PortfolioGrid() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeProject, setActiveProject] = useState<PortfolioProject | null>(null);

  const categories = [
    'All',
    'Living Room',
    'Bedroom',
    'Home Office',
    'Dining',
    'Balcony',
    'Full Home'
  ];

  const filteredProjects = selectedCategory === 'All'
    ? PORTFOLIO_PROJECTS
    : PORTFOLIO_PROJECTS.filter(p => p.category === selectedCategory);

  return (
    <div className="space-y-10">
      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2 md:gap-3">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-5 py-2 rounded-full text-xs uppercase tracking-widest transition-all duration-300 font-medium ${
              selectedCategory === cat
                ? 'bg-gold-500 text-forest-950 shadow-glow font-bold scale-105'
                : 'bg-forest-900/80 border border-forest-800/60 text-ivory-300 hover:text-ivory-100 hover:border-gold-500/40'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Editorial Image Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProjects.map((project, idx) => (
          <div
            key={project.id}
            onClick={() => setActiveProject(project)}
            className="group relative cursor-pointer bg-forest-900 rounded-3xl overflow-hidden border border-forest-800/50 hover:border-gold-500/40 transition-all duration-500 shadow-card hover:shadow-glow"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden">
              <Image
                src={project.imageUrl}
                alt={project.title}
                fill
                className="object-cover group-hover:scale-108 transition-transform duration-700 brightness-90 group-hover:brightness-100"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

              <div className="absolute top-4 left-4">
                <span className="bg-forest-950/80 backdrop-blur-md text-ivory-200 border border-gold-500/30 text-[10px] uppercase font-semibold tracking-widest px-3 py-1 rounded-full">
                  {project.category}
                </span>
              </div>

              {/* Hover Details Overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-6 flex flex-col justify-end transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                <p className="text-xs uppercase tracking-widest text-gold-400 font-medium mb-1">
                  {project.location}
                </p>
                <h3 className="text-xl font-editorial font-bold text-ivory-100 group-hover:text-gold-300 transition-colors">
                  {project.title}
                </h3>
                <div className="mt-3 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-300 pt-2 border-t border-ivory-100/20">
                  <span className="text-[11px] text-ivory-300 uppercase tracking-widest font-medium">
                    View Project Details
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-gold-400" />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Project Detail Modal */}
      {activeProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-forest-950/90 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-4xl bg-forest-900 border border-gold-500/30 rounded-3xl overflow-hidden shadow-2xl max-h-[90vh] overflow-y-auto">
            {/* Close Button */}
            <button
              onClick={() => setActiveProject(null)}
              className="absolute top-6 right-6 z-20 bg-forest-950/80 hover:bg-forest-950 text-ivory-200 p-2 rounded-full border border-forest-700 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2">
              {/* Modal Image */}
              <div className="relative h-72 md:h-full min-h-[350px]">
                <Image
                  src={activeProject.imageUrl}
                  alt={activeProject.title}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Modal Content */}
              <div className="p-8 md:p-10 space-y-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-gold-500 text-xs uppercase tracking-widest font-semibold mb-2">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{activeProject.category} Styling</span>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-editorial font-bold text-ivory-100 mb-2">
                    {activeProject.title}
                  </h3>
                  <div className="flex items-center gap-2 text-xs text-ivory-300/80 mb-4">
                    <MapPin className="w-3.5 h-3.5 text-gold-500" />
                    <span>{activeProject.location}</span>
                  </div>
                  <p className="text-sm text-ivory-200/90 leading-relaxed">
                    {activeProject.description}
                  </p>
                </div>

                <div className="bg-forest-950/70 border border-forest-800/80 rounded-2xl p-4 grid grid-cols-2 gap-4 text-xs">
                  <div>
                    <span className="block text-ivory-400/60 uppercase tracking-widest text-[10px]">Style</span>
                    <span className="font-semibold text-gold-400">{activeProject.details.styleTag}</span>
                  </div>
                  <div>
                    <span className="block text-ivory-400/60 uppercase tracking-widest text-[10px]">Budget Tier</span>
                    <span className="font-semibold text-ivory-100">{activeProject.details.budgetCategory}</span>
                  </div>
                  <div>
                    <span className="block text-ivory-400/60 uppercase tracking-widest text-[10px]">Space Type</span>
                    <span className="font-semibold text-ivory-100">{activeProject.details.spaceType}</span>
                  </div>
                  <div>
                    <span className="block text-ivory-400/60 uppercase tracking-widest text-[10px]">Turnaround</span>
                    <span className="font-semibold text-ivory-100">{activeProject.details.timeline}</span>
                  </div>
                </div>

                <a
                  href="/consultation"
                  className="w-full text-center bg-gold-500 hover:bg-gold-600 text-forest-950 font-semibold py-3.5 rounded-xl text-xs uppercase tracking-widest transition-all"
                >
                  Style A Similar Space For My Home
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
