/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Video, Award, Sparkles, Paintbrush, Camera, ArrowRight, Play } from 'lucide-react';
import { PERSONAL_INFO } from '../data';

export default function Hero() {
  const [titleIndex, setTitleIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setTitleIndex((prev) => (prev + 1) % PERSONAL_INFO.titles.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const handleScrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  // Icon mapping for cycling headers
  const getHeaderIcon = (index: number) => {
    switch (index) {
      case 0: return <Video className="w-5 h-5 text-blue-400" />;
      case 1: return <Paintbrush className="w-5 h-5 text-indigo-400" />;
      case 2: return <Sparkles className="w-5 h-5 text-purple-400" />;
      case 3: return <Camera className="w-5 h-5 text-emerald-400" />;
      default: return <Video className="w-5 h-5 text-blue-400" />;
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-black text-white"
    >
      {/* Cinematic Ambient Flare Gradients */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-blue-600/10 blur-[130px] -z-10 pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-[400px] h-[400px] rounded-full bg-indigo-600/8 blur-[120px] -z-10 pointer-events-none" />
      <div className="absolute top-1/3 left-1/4 w-[300px] h-[300px] rounded-full bg-purple-600/5 blur-[100px] -z-10 pointer-events-none" />

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff03_1px,transparent_1px)] [background-size:16px_16px] opacity-70" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Hero Left Content */}
        <div className="lg:col-span-7 flex flex-col justify-center space-y-6 lg:text-left text-center">
          
          {/* Subtle Creative Badge */}
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="self-center lg:self-start inline-flex items-center space-x-2 bg-zinc-900/80 border border-zinc-800/80 rounded-full px-3.5 py-1.5 shadow-[0_4px_15px_rgba(0,0,0,0.4)]"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            <span className="font-mono text-xs text-zinc-300 font-semibold tracking-wide uppercase flex items-center gap-1.5">
              Available for Freelance & Full-time <Award className="w-3.5 h-3.5 text-blue-400" />
            </span>
          </motion.div>

          {/* Name Header */}
          <div className="space-y-1">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-4xl md:text-6xl lg:text-7xl font-sans font-bold tracking-tight bg-gradient-to-r from-zinc-100 via-white to-zinc-300 bg-clip-text text-transparent"
            >
              {PERSONAL_INFO.name}
            </motion.h1>
          </div>

          {/* Scrolling Creative Dynamic Title */}
          <div className="h-10 md:h-12 flex items-center justify-center lg:justify-start" id="dynamic-carousel-wrap">
            <AnimatePresence mode="wait">
              <motion.div
                key={titleIndex}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.35 }}
                className="flex items-center space-x-3 text-lg md:text-2xl font-sans font-semibold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-300 to-indigo-500"
              >
                {getHeaderIcon(titleIndex)}
                <span>{PERSONAL_INFO.titles[titleIndex]}</span>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Tagline & Statement */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-base md:text-lg font-sans text-zinc-400 leading-relaxed max-w-xl mx-auto lg:mx-0 font-medium border-l-2 border-zinc-800/80 pl-4 py-1"
          >
            "{PERSONAL_INFO.tagline}"
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="text-sm text-zinc-400 leading-relaxed max-w-xl mx-auto lg:mx-0"
          >
            {PERSONAL_INFO.summary}
          </motion.p>

          {/* Hero Buttons CTA */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4"
          >
            <button
              onClick={() => handleScrollTo('portfolio')}
              className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-sans text-sm font-semibold tracking-wider uppercase transition-all duration-300 shadow-[0_5px_20px_rgba(59,130,246,0.3)] hover:scale-[1.02] active:scale-[0.98] group"
              id="hero-cta-portfolio"
            >
              <span>Explore Portfolio</span>
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => handleScrollTo('contact')}
              className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-zinc-950 border border-zinc-800 hover:border-zinc-700 text-zinc-200 hover:text-white font-sans text-sm font-semibold tracking-wider uppercase transition-all duration-300 hover:scale-[1.02]"
              id="hero-cta-contact"
            >
              <span>Hire Me</span>
            </button>
          </motion.div>

          {/* Social Proof Stats Bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="grid grid-cols-3 gap-6 pt-8 border-t border-zinc-900 max-w-md mx-auto lg:mx-0"
          >
            <div>
              <p className="text-2xl font-bold text-white font-sans">1.5+</p>
              <p className="text-[11px] text-zinc-500 uppercase tracking-widest font-mono">Years Exp</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-white font-sans">100%</p>
              <p className="text-[11px] text-zinc-500 uppercase tracking-widest font-mono">Visual Appeal</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-white font-sans">50+</p>
              <p className="text-[11px] text-zinc-500 uppercase tracking-widest font-mono">Creative Works</p>
            </div>
          </motion.div>

        </div>

        {/* Hero Right Media Panel */}
        <div className="lg:col-span-5 relative flex justify-center items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.93 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="relative w-full max-w-sm aspect-[4/5] rounded-2xl overflow-hidden group border border-zinc-800 shadow-[0_15px_40px_rgba(0,0,0,0.7)]"
            id="hero-image-block"
          >
            {/* Cinematic Camera View overlay frame bounds */}
            <div className="absolute top-4 left-4 font-mono text-[9px] text-red-500/80 flex items-center space-x-1.5 z-20 bg-black/40 px-2 py-0.5 rounded backdrop-blur">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-red-500"></span>
              </span>
              <span>● REC</span>
            </div>
            <div className="absolute top-4 right-4 font-mono text-[9px] text-zinc-400 z-20 bg-black/40 px-2 py-0.5 rounded backdrop-blur">
              1080p 60fps
            </div>
            <div className="absolute bottom-4 left-4 right-4 font-mono text-[9px] text-zinc-400 z-20 flex justify-between bg-black/40 px-3 py-1 rounded backdrop-blur" id="camera-focus-bars">
              <span>F 2.8</span>
              <span>ISO 400</span>
              <span>1/125s</span>
            </div>

            {/* Premium Cinematic Photo */}
            <img
              src="https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&q=80&w=800"
              alt="Sakthinathan Creative Worksite"
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              referrerPolicy="no-referrer"
            />

            {/* Glowing Gradient Overlay on the image bottom */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-transparent opacity-90 transition-opacity" />

            {/* Visual Editing Glow Play Button inside frame */}
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/30 backdrop-blur-xs">
              <div className="w-16 h-16 rounded-full bg-blue-600/80 flex items-center justify-center text-white scale-90 group-hover:scale-100 transition-transform duration-300 shadow-[0_0_20px_rgba(37,99,235,0.6)]">
                <Play className="w-6 h-6 fill-current text-white translate-x-0.5" />
              </div>
            </div>

            {/* Beautiful floating labels over image */}
            <div className="absolute bottom-16 left-4 right-4 z-20 bg-zinc-950/80 backdrop-blur-md p-4 rounded-xl border border-zinc-800/80 shadow-lg">
              <div className="flex items-center space-x-3">
                <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400">
                  <Video className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase font-mono tracking-widest text-zinc-500">Feature Highlight</p>
                  <p className="text-sm font-sans font-bold text-white leading-tight">Visual Storytelling & Editing</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Secondary abstract overlay to add depth */}
          <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-indigo-500/10 rounded-full blur-3xl -z-10" />
          <div className="absolute -top-6 -left-6 w-24 h-24 bg-blue-500/10 rounded-full blur-2xl -z-10" />
        </div>

      </div>

      {/* Floating Scroll Cue */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-1.5 opacity-50 hover:opacity-100 transition-opacity pointer-events-none">
        <span className="font-mono text-[9px] uppercase tracking-widest text-zinc-400">SCROLL DOWN</span>
        <div className="w-5 h-9 rounded-full border-2 border-zinc-800 p-1 flex justify-center">
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-1 h-2 rounded-full bg-blue-500"
          />
        </div>
      </div>
    </section>
  );
}
