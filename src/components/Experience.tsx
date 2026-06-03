/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion } from 'motion/react';
import { Briefcase, GraduationCap, Calendar, MapPin, ChevronRight, Award, Trophy } from 'lucide-react';
import { EXPERIENCE_HISTORY, EDUCATION_HISTORY } from '../data';

export default function Experience() {
  const [activeTab, setActiveTab] = useState<'work' | 'education'>('work');

  return (
    <section id="experience" className="relative py-24 bg-black overflow-hidden border-t border-zinc-900">
      {/* Background Gradients */}
      <div className="absolute top-1/4 right-0 w-80 h-80 rounded-full bg-blue-600/5 blur-[100px] pointer-events-none" />
      <div className="absolute top-2/3 left-0 w-80 h-80 rounded-full bg-indigo-600/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Toggle Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="font-mono text-xs text-blue-400 uppercase tracking-widest block mb-1">
              THE JOURNEY
            </span>
            <h2 className="text-3xl md:text-5xl font-sans font-bold tracking-tight text-white">
              History & Milestones
            </h2>
          </div>

          {/* Toggle Tab Buttons */}
          <div className="flex p-1 rounded-xl bg-zinc-900 border border-zinc-800 self-start" id="experience-view-toggle">
            <button
              onClick={() => setActiveTab('work')}
              className={`flex items-center space-x-2 px-5 py-2.5 rounded-lg text-xs uppercase tracking-wider font-semibold font-sans transition-all duration-300 ${
                activeTab === 'work'
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <Briefcase className="w-4 h-4" />
              <span>Experience</span>
            </button>
            <button
              onClick={() => setActiveTab('education')}
              className={`flex items-center space-x-2 px-5 py-2.5 rounded-lg text-xs uppercase tracking-wider font-semibold font-sans transition-all duration-300 ${
                activeTab === 'education'
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <GraduationCap className="w-4 h-4" />
              <span>Education</span>
            </button>
          </div>
        </div>

        {/* Timeline Path */}
        <div className="relative border-l-2 border-zinc-900 pl-6 md:pl-10 space-y-12 max-w-4xl mx-auto" id="timeline-scroll-axis">
          
          {activeTab === 'work' ? (
            EXPERIENCE_HISTORY.map((exp, index) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: -15 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="relative"
              >
                {/* Timeline node */}
                <span className="absolute -left-[31px] md:-left-[47px] top-1 w-4 h-4 rounded-full bg-black border-2 border-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.8)] z-10 flex items-center justify-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
                </span>

                {/* Main Card */}
                <div className="p-6 md:p-8 rounded-2xl bg-zinc-950/40 border border-zinc-900 hover:border-zinc-800 transition-all duration-300 hover:bg-zinc-900/10 group shadow-lg">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-2.5 mb-4">
                    <div>
                      <h3 className="text-lg md:text-xl font-sans font-bold text-white group-hover:text-blue-400 transition-colors">
                        {exp.role}
                      </h3>
                      <p className="text-sm font-sans font-medium text-zinc-400 flex items-center mt-0.5">
                        <span className="text-zinc-300 font-semibold">{exp.company}</span>
                        {exp.location && (
                          <>
                            <span className="mx-2 text-zinc-700">•</span>
                            <span className="inline-flex items-center text-xs text-zinc-500">
                              <MapPin className="w-3 h-3 mr-1" />
                              {exp.location}
                            </span>
                          </>
                        )}
                      </p>
                    </div>

                    {/* Period Label */}
                    <span className="inline-flex items-center space-x-1.5 text-xs font-mono font-bold text-blue-400 px-3 py-1 bg-blue-500/5 border border-blue-500/10 rounded-full self-start md:self-center">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{exp.period}</span>
                    </span>
                  </div>

                  {/* Bullet points mapping */}
                  <ul className="space-y-2.5 mb-6 text-sm text-zinc-400 leading-relaxed font-sans list-none">
                    {exp.bulletPoints.map((pt, pi) => (
                      <li key={pi} className="flex items-start">
                        <ChevronRight className="w-4 h-4 text-indigo-500 flex-shrink-0 mt-1 mr-2" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Skills tags associated at bottom */}
                  <div className="flex flex-wrap gap-1.5 border-t border-zinc-900/80 pt-4">
                    {exp.skillsAssociated.map((skill, si) => (
                      <span
                        key={si}
                        className="text-[10px] font-mono font-medium text-zinc-400 bg-zinc-900 border border-zinc-850 px-2.5 py-1 rounded"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                </div>
              </motion.div>
            ))
          ) : (
            EDUCATION_HISTORY.map((edu, index) => (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, x: -15 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="relative"
              >
                {/* Timeline node */}
                <span className="absolute -left-[31px] md:-left-[47px] top-1 w-4 h-4 rounded-full bg-black border-2 border-indigo-500 shadow-[0_0_8px_rgba(99,102,241,0.8)] z-10 flex items-center justify-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse" />
                </span>

                {/* Main Card */}
                <div className="p-6 md:p-8 rounded-2xl bg-zinc-950/40 border border-zinc-900 hover:border-zinc-800 transition-all duration-300 hover:bg-zinc-900/10 group shadow-lg">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4">
                    <div>
                      <h3 className="text-lg md:text-xl font-sans font-bold text-white group-hover:text-indigo-400 transition-colors">
                        {edu.degree}
                      </h3>
                      <p className="text-sm font-sans font-semibold text-zinc-300 mt-0.5">
                        {edu.institution}
                      </p>
                    </div>

                    {/* Period Label */}
                    <span className="inline-flex items-center space-x-1.5 text-xs font-mono font-bold text-indigo-400 px-3 py-1 bg-indigo-500/5 border border-indigo-500/10 rounded-full self-start md:self-center">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{edu.period}</span>
                    </span>
                  </div>

                  {edu.details && (
                    <p className="text-sm font-sans text-zinc-400 leading-relaxed border-l border-zinc-800 pl-4 py-0.5 mt-2">
                      {edu.details}
                    </p>
                  )}

                  {/* Additional details depending on school */}
                  {edu.id === 'edu-1' && (
                    <div className="mt-4 flex items-center space-x-2 text-xs font-mono text-zinc-500 bg-zinc-900/35 p-2 rounded-lg border border-zinc-900">
                      <Trophy className="w-3.5 h-3.5 text-amber-500 flex-shrink-0" />
                      <span>Heads the campus content committee & coordinate digital reporting campaigns</span>
                    </div>
                  )}
                </div>
              </motion.div>
            ))
          )}

        </div>

      </div>
    </section>
  );
}
