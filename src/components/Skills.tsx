/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion } from 'motion/react';
import { Video, Paintbrush, Award, Cpu, Sparkles, Wand2, Star } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data';

export default function Skills() {
  const [activeTab, setActiveTab] = useState(0);

  const getCategoryIcon = (name: string) => {
    switch (name) {
      case 'Video Editing':
        return <Video className="w-4 h-4" />;
      case 'Graphic Design':
        return <Paintbrush className="w-4 h-4" />;
      case 'Creative Core Skills':
        return <Star className="w-4 h-4" />;
      case 'AI & Next-Gen Tools':
        return <Sparkles className="w-4 h-4 text-amber-400" />;
      default:
        return <Award className="w-4 h-4" />;
    }
  };

  return (
    <section id="skills" className="relative py-24 bg-zinc-950 overflow-hidden border-t border-zinc-900">
      {/* Dynamic Background Ambient flare */}
      <div className="absolute top-1/2 right-0 w-80 h-80 rounded-full bg-indigo-600/5 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-80 h-80 rounded-full bg-blue-600/5 blur-[110px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Title */}
        <div className="text-center md:text-left mb-16">
          <span className="font-mono text-xs text-blue-400 uppercase tracking-widest block mb-1">
            CREATIVE POWERHOUSE
          </span>
          <h2 className="text-3xl md:text-5xl font-sans font-bold tracking-tight text-white">
            Professional Armament
          </h2>
          <p className="text-sm font-sans text-zinc-400 mt-2 max-w-lg leading-relaxed">
            A unique blend of standard visual production softwares, active camera handling, and state-of-the-art Generative AI amplification tools.
          </p>
        </div>

        {/* Modular Grid with Tabs */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column - Category Selectors */}
          <div className="lg:col-span-4 flex flex-col space-y-3.5" id="skill-category-selectors">
            {SKILL_CATEGORIES.map((cat, i) => (
              <button
                key={i}
                onClick={() => setActiveTab(i)}
                className={`w-full p-4.5 rounded-xl text-left font-sans text-sm font-semibold transition-all duration-300 flex items-center justify-between border ${
                  activeTab === i
                    ? 'bg-zinc-900 border-zinc-700 text-white shadow-lg shadow-black/40 translate-x-1'
                    : 'bg-zinc-950/40 border-zinc-900 text-zinc-400 hover:border-zinc-800 hover:text-white hover:bg-zinc-900/30'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div
                    className={`p-2 rounded-lg transition-colors ${
                      activeTab === i ? 'bg-blue-600/20 text-blue-400' : 'bg-zinc-900 text-zinc-500'
                    }`}
                  >
                    {getCategoryIcon(cat.categoryName)}
                  </div>
                  <span>{cat.categoryName}</span>
                </div>
                <div
                  className={`w-1.5 h-1.5 rounded-full transition-colors ${
                    activeTab === i ? 'bg-blue-400' : 'bg-transparent'
                  }`}
                />
              </button>
            ))}

            {/* Artificial Intelligence Insight Panel */}
            <div className="p-5 rounded-2xl bg-gradient-to-tr from-zinc-950 to-zinc-900 border border-zinc-800/80 mt-6 shadow-md relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/5 rounded-full blur-xl pointer-events-none" />
              <div className="flex items-center space-x-2.5 mb-3">
                <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400">
                  <Cpu className="w-4 h-4" />
                </div>
                <span className="font-sans font-bold text-xs text-white uppercase tracking-wider">AI Co-Creation</span>
              </div>
              <p className="text-xs font-sans text-zinc-400 leading-relaxed mb-1">
                "Leveraging Claude, Firefly, and Midjourney to accelerate asset staging, text layouts, and color lookup table models."
              </p>
            </div>
          </div>

          {/* Right Column - Skill Indicators (Progress Bars) */}
          <div className="lg:col-span-8 bg-zinc-900/40 border border-zinc-900 p-6 md:p-8 rounded-2xl shadow-xl min-h-[350px]">
            <div className="mb-6 flex items-center justify-between border-b border-zinc-800 pb-4">
              <div className="flex items-center space-x-2.5">
                <span className="p-1.5 rounded bg-blue-500/10 text-blue-400">
                  {getCategoryIcon(SKILL_CATEGORIES[activeTab].categoryName)}
                </span>
                <span className="font-sans font-bold text-white text-base">
                  {SKILL_CATEGORIES[activeTab].categoryName}
                </span>
              </div>
              <span className="font-mono text-2xs text-zinc-500 uppercase tracking-widest leading-none">
                {SKILL_CATEGORIES[activeTab].skills.length} core competencies
              </span>
            </div>

            <div className="space-y-6">
              {SKILL_CATEGORIES[activeTab].skills.map((skill, si) => (
                <div key={si} className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-sans font-semibold text-zinc-200">{skill.name}</span>
                    <span className="font-mono text-xs text-zinc-400 font-medium">{skill.level}%</span>
                  </div>
                  <div className="h-2 w-full bg-zinc-950 rounded-full overflow-hidden border border-zinc-800/20">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.level}%` }}
                      transition={{ duration: 0.8, ease: 'easeOut' }}
                      className="h-full bg-gradient-to-r from-blue-600 via-blue-500 to-indigo-500 rounded-full shadow-[0_0_8px_rgba(59,130,246,0.5)]"
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Informational Subtext */}
            <div className="mt-8 pt-6 border-t border-zinc-800/60 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-3 bg-zinc-950/20 border border-zinc-900 rounded-lg text-2xs font-sans text-zinc-400 leading-relaxed">
                <strong className="text-zinc-300 block mb-0.5">Industry Standards</strong>
                Every skill metric represents rigorous client project deployments, agency work, or active institutional engagements.
              </div>
              <div className="p-3 bg-zinc-950/20 border border-zinc-900 rounded-lg text-2xs font-sans text-zinc-400 leading-relaxed">
                <strong className="text-zinc-300 block mb-0.5">Continuous Learning</strong>
                Constantly upgrading masteries in cinematic video engineering, and custom prompt heuristics to keep deliverables next-gen.
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
