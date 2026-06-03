/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, ChevronRight, Eye, Heart, Share2, Layers, Search, Film, ExternalLink, X, Folder, HardDrive } from 'lucide-react';
import { PORTFOLIO_PROJECTS } from '../data';
import { Project } from '../types';

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState<'All' | 'Video Editing' | 'Graphic Design' | 'Photography' | 'Motion Graphics'>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const categories: ('All' | 'Video Editing' | 'Graphic Design' | 'Photography' | 'Motion Graphics')[] = [
    'All',
    'Video Editing',
    'Graphic Design',
    'Photography',
    'Motion Graphics'
  ];

  const filteredProjects = activeCategory === 'All'
    ? PORTFOLIO_PROJECTS
    : PORTFOLIO_PROJECTS.filter(p => p.category === activeCategory);

  return (
    <section id="portfolio" className="relative py-24 bg-zinc-950/20 overflow-hidden border-t border-zinc-900">
      {/* Background Ornaments */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-blue-600/5 rounded-full blur-[110px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-indigo-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="font-mono text-xs text-blue-400 uppercase tracking-widest">
                CURATED ARCHIVE
              </span>
              <span className="h-1 w-1 bg-zinc-700 rounded-full" />
              <a 
                href="https://drive.google.com/drive/folders/1BW4dVHyOWu7K93sTLSASsQNdD1jj7yxh?usp=sharing" 
                target="_blank" 
                rel="noopener noreferrer"
                className="font-mono text-2xs text-amber-400 hover:text-amber-300 transition-colors flex items-center gap-1 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20"
              >
                <Folder className="w-3 h-3" />
                <span>Full Cloud Drive Active ↗</span>
              </a>
            </div>
            <h2 className="text-3xl md:text-5xl font-sans font-bold tracking-tight text-white">
              Sought-after Works
            </h2>
            <p className="text-zinc-400 font-sans text-sm mt-2 max-w-xl">
              Focusing on high-fidelity designs, speed, and real metrics. Click on any project below to load metadata, or open the big master collection folders directly on Google Drive.
            </p>
          </div>

          {/* Filtering Tabs */}
          <div className="flex flex-wrap gap-1.5" id="portfolio-category-tabs">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4.5 py-2.5 rounded-xl font-sans text-xs font-semibold transition-all duration-300 ${
                  activeCategory === cat
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/10'
                    : 'bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Portfolio Projects Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          id="projects-grid"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((p) => (
              <motion.div
                layout
                key={p.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35 }}
                className="group relative rounded-2xl bg-zinc-950 border border-zinc-900 hover:border-zinc-800 p-3.5 transition-all duration-300 hover:shadow-2xl hover:shadow-black/60 flex flex-col h-full"
              >
                
                {/* Image Wrap */}
                <div className="relative aspect-video rounded-xl overflow-hidden mb-4 bg-zinc-900">
                  <img
                    src={p.thumbnailUrl}
                    alt={p.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent opacity-80" />
                  
                  {/* Category Pill over image */}
                  <span className="absolute top-2.5 left-2.5 px-2.5 py-1 text-[9px] font-mono font-bold uppercase tracking-wider rounded-lg bg-zinc-950/80 backdrop-blur-md border border-zinc-900 text-zinc-300">
                    {p.category}
                  </span>

                  {/* Play / Inspect Overlay Indicator */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/40 backdrop-blur-xs">
                    <span className="p-3 rounded-full bg-blue-500 text-white shadow-lg shadow-blue-400/20 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                      <Search className="w-5 h-5" />
                    </span>
                  </div>
                </div>

                {/* Card Info */}
                <div className="flex flex-col flex-grow">
                  <div className="flex items-center justify-between gap-2.5 mb-1.5">
                    <h3 className="font-sans font-bold text-white text-base leading-snug group-hover:text-blue-400 transition-colors">
                      {p.title}
                    </h3>
                  </div>
                  <p className="font-sans text-xs text-zinc-400 leading-relaxed mb-4 flex-grow line-clamp-2">
                    {p.description}
                  </p>

                  {/* Badges */}
                  <div className="flex flex-wrap gap-1 mb-4" id="tools-bag">
                    {p.tools.slice(0, 2).map((tbl, ti) => (
                      <span
                        key={ti}
                        className="text-[9px] font-mono leading-none px-2 py-1 bg-zinc-900/60 text-zinc-400 rounded-md border border-zinc-900"
                      >
                        {tbl}
                      </span>
                    ))}
                    {p.tools.length > 2 && (
                      <span className="text-[9px] font-mono leading-none px-1.5 py-1 bg-zinc-900 text-zinc-500 rounded-md border border-zinc-900">
                        +{p.tools.length - 2} more
                      </span>
                    )}
                  </div>

                  {/* Card Trigger Details Button */}
                  <button
                    onClick={() => setSelectedProject(p)}
                    className="w-full py-2.5 rounded-xl border border-zinc-800 text-zinc-300 hover:text-white hover:border-zinc-700 bg-zinc-950 hover:bg-zinc-900/40 text-xs font-semibold tracking-wider uppercase transition-colors duration-300 flex items-center justify-center space-x-2"
                  >
                    <span>View Project</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Huge Call to Action: Massive GDrive Link requested by user */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 p-8 md:p-12 rounded-3xl relative overflow-hidden bg-zinc-950 border-2 border-dashed border-blue-500/30 shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-8"
          id="google-drive-portfolio-banner"
        >
          {/* Ambient lighting spheres */}
          <div className="absolute -top-12 -right-12 w-96 h-96 bg-blue-500/10 rounded-full blur-[120px] pointer-events-none" />
          <div className="absolute -bottom-12 -left-12 w-96 h-96 bg-indigo-500/5 rounded-full blur-[120px] pointer-events-none" />
          
          <div className="relative z-10 max-w-2xl text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-500/10 border border-amber-500/20 text-amber-300 text-2xs font-mono uppercase tracking-wider rounded-lg mb-4 shadow-sm animate-pulse">
              <HardDrive className="w-3.5 h-3.5 text-amber-400" />
              <span>LIVE CLOUD ARCHIVE</span>
            </div>
            <h3 className="text-3xl md:text-5xl font-sans font-bold tracking-tight text-white leading-tight mb-4">
              Explore the <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-450 via-indigo-450 to-amber-350">Complete Master Portfolio</span>
            </h3>
            <p className="text-base font-sans text-zinc-300 leading-relaxed max-w-xl">
              Get direct raw access to high-resolution original designs, raw 4K YouTube video exports, layered Photoshop/After Effects design templates, and high-fidelity camera captures directly inside my personal Google Drive.
            </p>
            <div className="flex flex-wrap gap-x-6 gap-y-2 mt-6 justify-center lg:justify-start text-xs font-mono text-zinc-400">
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
                Raw Asset Directories
              </span>
              <span>•</span>
              <span>Layered Templates Included</span>
              <span>•</span>
              <span>Instant Download Enabled</span>
            </div>
          </div>

          <div className="relative z-10 flex-shrink-0 w-full lg:w-auto">
            <motion.a
              href="https://drive.google.com/drive/folders/1BW4dVHyOWu7K93sTLSASsQNdD1jj7yxh?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="w-full lg:w-auto inline-flex items-center justify-center gap-3 px-8 py-5 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-amber-500 hover:from-blue-500 hover:to-amber-400 text-white font-sans text-sm font-bold tracking-wider uppercase shadow-2xl shadow-blue-500/35 transition-all duration-300"
              id="google-drive-main-cta"
            >
              <Folder className="w-5 h-5 text-white" />
              <span>Open Google Drive Folder</span>
              <ExternalLink className="w-4 h-4 text-white/50" />
            </motion.a>
          </div>
        </motion.div>

        {/* Modal Case study Overlay */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center px-4 py-8 bg-black/85 backdrop-blur-md"
              id="portfolio-case-study-overlay"
            >
              <motion.div
                initial={{ scale: 0.95, y: 15 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 15 }}
                transition={{ duration: 0.3 }}
                className="w-full max-w-3xl bg-zinc-950 border border-zinc-850 rounded-2xl overflow-hidden max-h-[85vh] flex flex-col shadow-2xl relative"
                onClick={(e) => e.stopPropagation()}
              >
                
                {/* Header Actions */}
                <div className="p-4 bg-zinc-950 flex items-center justify-between border-b border-zinc-900">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-blue-400 bg-blue-500/5 px-2.5 py-1 rounded-md border border-blue-500/10">
                    {selectedProject.category}
                  </span>
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="p-1.5 rounded-lg border border-zinc-800 text-zinc-400 hover:text-white hover:bg-zinc-900 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Scrollable Core */}
                <div className="p-6 overflow-y-auto space-y-6">
                  
                  {/* Media Frame Placeholder */}
                  <div className="relative aspect-video rounded-xl overflow-hidden border border-zinc-800 bg-zinc-950 group">
                    <img
                      src={selectedProject.thumbnailUrl}
                      alt={selectedProject.title}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
                    
                    {/* Simulated editing timeline player if it's editing */}
                    {selectedProject.category === 'Video Editing' && (
                      <div className="absolute bottom-3 left-3 right-3 bg-black/80 backdrop-blur-md p-3 rounded-lg border border-zinc-900/80">
                        {/* Playhead slider */}
                        <div className="flex items-center space-x-3 mb-2">
                          <button className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs">
                            <Play className="w-3 h-3 fill-current translate-x-0.5" />
                          </button>
                          <div className="h-1 flex-grow bg-zinc-800 rounded-full overflow-hidden relative">
                            <div className="absolute left-0 top-0 bottom-0 w-[42%] bg-blue-500" />
                          </div>
                          <span className="font-mono text-[9px] text-zinc-400 pr-1">00:04 / 00:15</span>
                        </div>
                        {/* Soundtrack pattern visualizer */}
                        <div className="flex items-end justify-between h-5 gap-0.5 px-1 bg-zinc-950/50 py-0.5 rounded">
                          {[...Array(24)].map((_, barI) => {
                            const barH = [3, 5, 2, 8, 4, 1, 9, 7, 5, 3, 6, 8, 4, 3, 6, 9, 1, 4, 8, 5, 7, 3, 5, 2][barI];
                            return (
                              <div
                                key={barI}
                                className={`w-full rounded-sm ${barI < 10 ? 'bg-blue-400/80' : 'bg-zinc-700'}`}
                                style={{ height: `${barH * 10}%` }}
                              />
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Text Description Block */}
                  <div className="space-y-3">
                    <h3 className="text-xl md:text-2xl font-sans font-bold text-white">
                      {selectedProject.title}
                    </h3>
                    <p className="font-sans text-sm text-zinc-400 leading-relaxed">
                      {selectedProject.longDescription || selectedProject.description}
                    </p>
                  </div>

                  {/* Tool list mapping */}
                  <div>
                    <h4 className="font-mono text-[10px] text-zinc-500 uppercase tracking-widest block mb-2.5">
                      Operational Toolkit
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedProject.tools.map((tech, ti) => (
                        <span
                          key={ti}
                          className="px-3 py-1.5 bg-zinc-900 border border-zinc-800/80 rounded-xl text-xs font-sans font-semibold text-zinc-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Viewer Performance Indicators if present */}
                  {selectedProject.engagementStats && (
                    <div className="pt-4 border-t border-zinc-900">
                      <h4 className="font-mono text-[10px] text-zinc-500 uppercase tracking-widest block mb-3">
                        Social Verification Benchmarks
                      </h4>
                      <div className="grid grid-cols-3 gap-4" id="engagement-indicator-tabs">
                        {selectedProject.engagementStats.views && (
                          <div className="p-3.5 rounded-xl bg-zinc-900 border border-zinc-850 flex items-center space-x-3">
                            <Eye className="w-4 h-4 text-zinc-400 group-hover:text-blue-400" />
                            <div>
                              <p className="text-2xs font-mono text-zinc-500 uppercase leading-none">Views</p>
                              <p className="text-sm font-semibold text-white font-sans mt-1">{selectedProject.engagementStats.views}</p>
                            </div>
                          </div>
                        )}
                        {selectedProject.engagementStats.likes && (
                          <div className="p-3.5 rounded-xl bg-zinc-900 border border-zinc-850 flex items-center space-x-3">
                            <Heart className="w-4 h-4 text-zinc-400 text-red-500/80" />
                            <div>
                              <p className="text-2xs font-mono text-zinc-500 uppercase leading-none">Likes</p>
                              <p className="text-sm font-semibold text-white font-sans mt-1">{selectedProject.engagementStats.likes}</p>
                            </div>
                          </div>
                        )}
                        {selectedProject.engagementStats.shares && (
                          <div className="p-3.5 rounded-xl bg-zinc-900 border border-zinc-850 flex items-center space-x-3">
                            <Share2 className="w-4 h-4 text-zinc-400 text-blue-400/80" />
                            <div>
                              <p className="text-2xs font-mono text-zinc-500 uppercase leading-none">Shares</p>
                              <p className="text-sm font-semibold text-white font-sans mt-1">{selectedProject.engagementStats.shares}</p>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                </div>

                {/* Footer action bar */}
                <div className="p-4.5 bg-zinc-950 border-t border-zinc-900 flex justify-end">
                  <a
                    href="https://wa.me/919344590582"
                    target="_blank"
                    className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-sans text-xs font-semibold uppercase tracking-wider transition-colors"
                  >
                    Discuss Similar Project
                  </a>
                </div>

              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
