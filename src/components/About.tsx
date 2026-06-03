/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Camera, Film, Compass, Landmark, Palette, Sparkles, CheckCircle } from 'lucide-react';
import { PERSONAL_INFO } from '../data';

export default function About() {
  const pillars = [
    {
      icon: <Film className="w-5 h-5 text-blue-400" />,
      title: 'Cinematic Precision',
      desc: 'Expert pacing and surgical speed cuts that keep retention levels exceptionally high.'
    },
    {
      icon: <Palette className="w-5 h-5 text-indigo-400" />,
      title: 'Aesthetic Identity',
      desc: 'Formulating high-contrast color cards, custom vector files, and modern branding kits.'
    },
    {
      icon: <Camera className="w-5 h-5 text-emerald-400" />,
      title: 'Visual Framing',
      desc: 'Camera optics coordination, capturing candid human stories, and precise lighting.'
    },
    {
      icon: <Compass className="w-5 h-5 text-purple-400" />,
      title: 'Content Strategy',
      desc: 'Architecting dynamic reels structure and social hooks that trigger organic growth.'
    }
  ];

  return (
    <section id="about" className="relative py-24 bg-black overflow-hidden border-t border-zinc-900">
      {/* Background Ornaments */}
      <div className="absolute top-1/4 left-10 w-96 h-96 rounded-full bg-blue-600/5 blur-[120px] pointer-events-none" />

      {/* 3D FLOATING BACKDROP OBSTACLES */}
      {/* Obstacle 1: Large Glossy Specular 3D Sphere */}
      <motion.div
        animate={{
          y: [0, -30, 0],
          x: [0, 15, 0],
          rotate: [0, 360]
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute top-16 right-[8%] w-36 h-36 rounded-full pointer-events-none select-none z-0 opacity-40 lg:opacity-75"
        style={{
          background: 'radial-gradient(circle at 35% 35%, rgba(59, 130, 246, 0.45) 0%, rgba(30, 58, 138, 0.15) 55%, rgba(0, 0, 0, 0.9) 100%)',
          boxShadow: 'inset -8px -8px 20px rgba(0, 0, 0, 0.95), inset 12px 12px 25px rgba(59, 130, 246, 0.4), 0 25px 50px rgba(0, 0, 0, 0.75)',
          backdropFilter: 'blur(2px)',
        }}
      >
        {/* Sphere highlight glare */}
        <div 
          className="absolute top-[12%] left-[12%] w-10 h-10 rounded-full select-none" 
          style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0) 80%)', filter: 'blur(0.5px)' }} 
        />
        {/* Outer glowing ring orbit */}
        <div className="absolute inset-[-15px] border border-blue-500/10 rounded-full animate-spin [animation-duration:20s]" />
      </motion.div>

      {/* Obstacle 2: 3D Isometric Spinning Glass Cube */}
      <motion.div
        animate={{
          y: [0, 25, 0],
          rotateX: [0, 180, 360],
          rotateY: [360, 180, 0]
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "linear"
        }}
        className="absolute bottom-24 left-[4%] w-28 h-28 pointer-events-none select-none z-0 hidden md:block opacity-30 lg:opacity-60"
        style={{
          perspective: '1200px',
          transformStyle: 'preserve-3d'
        }}
      >
        <div className="relative w-full h-full" style={{ transformStyle: 'preserve-3d' }}>
          {/* Glass 3D cube faces */}
          <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/20 to-purple-500/40 border border-white/20 rounded-xl shadow-inner backdrop-blur-[1px]" style={{ transform: 'translateZ(45px)' }} />
          <div className="absolute inset-0 bg-gradient-to-bl from-purple-600/10 to-indigo-600/20 border border-white/10 rounded-xl shadow-inner backdrop-blur-[1px]" style={{ transform: 'rotateY(90deg) translateZ(45px)' }} />
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600/15 to-violet-600/25 border border-white/15 rounded-xl shadow-inner backdrop-blur-[1px]" style={{ transform: 'rotateX(90deg) translateZ(45px)' }} />
          <div className="absolute inset-0 bg-gradient-to-r from-zinc-900/30 to-black/50 border border-zinc-800/20 rounded-xl" style={{ transform: 'rotateY(180deg) translateZ(45px)' }} />
        </div>
      </motion.div>

      {/* Obstacle 3: Floating reflective Emerald Orb */}
      <motion.div
        animate={{
          x: [0, -20, 0],
          y: [0, 35, 0],
          scale: [0.95, 1.05, 0.95]
        }}
        transition={{
          duration: 14,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute bottom-1/3 right-[5%] w-20 h-20 rounded-full pointer-events-none select-none z-0 opacity-40"
        style={{
          background: 'radial-gradient(circle at 30% 30%, rgba(16, 185, 129, 0.4) 0%, rgba(6, 95, 70, 0.1) 60%, rgba(0, 0, 0, 0.9) 100%)',
          boxShadow: 'inset -4px -4px 12px rgba(0, 0, 0, 0.9), inset 8px 8px 16px rgba(16, 185, 129, 0.35), 0 15px 30px rgba(0, 0, 0, 0.7)',
        }}
      >
        <div 
          className="absolute top-[15%] left-[15%] w-5 h-5 rounded-full" 
          style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.3) 0%, transparent 100%)' }} 
        />
      </motion.div>

      {/* Obstacle 4: Small Cyber Rings Torus Obstacle */}
      <motion.div
        animate={{
          y: [-20, 15, -20],
          rotate: [360, 0]
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute top-[40%] left-[25%] w-12 h-12 rounded-full border-2 border-indigo-500/25 border-dashed pointer-events-none select-none z-0 opacity-40"
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Horizontal Header Pattern */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="font-mono text-xs text-blue-400 uppercase tracking-widest block mb-2">
              INTRODUCING SAKTHINATHAN
            </span>
            <h2 className="text-3xl md:text-5xl font-sans font-bold tracking-tight text-white mb-4">
              Creative Storyteller <br />& Visual Architect
            </h2>
            {/* Diploma Certified Graphic Designer Accent Badge */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 font-sans text-xs font-semibold tracking-wide shadow-lg shadow-amber-950/20"
              id="diploma-credentials-badge"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
              <span>Diploma Certified Graphic Designer</span>
            </motion.div>
          </div>
          <div className="max-w-md">
            <p className="text-sm font-sans text-zinc-400 leading-relaxed border-l-2 border-zinc-800 pl-4 py-1">
              "Visual storytelling is not just about combining clips or matching color templates—it is about capturing the emotional resonance of a single instant."
            </p>
          </div>
        </div>

        {/* Narrative Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Decorative Image Block */}
          <div className="lg:col-span-5 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative aspect-square md:aspect-[4/5] rounded-2xl overflow-hidden border border-zinc-800 shadow-2xl group"
            >
              {/* Graphic Design Poster Backdrop placeholder */}
              <img
                src="https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&q=80&w=800"
                alt="Sakthinathan Editing Works"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              
              {/* Glass overlay with details */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-zinc-950/20 to-transparent" />
              
              <div className="absolute bottom-6 left-6 right-6 p-5 rounded-xl bg-zinc-950/85 backdrop-blur-md border border-zinc-900/60 shadow-lg">
                <span className="font-mono text-[9px] text-blue-400 uppercase tracking-widest font-bold">CORE MOTTO</span>
                <p className="text-sm font-sans font-semibold text-white mt-1">
                  "Delivering industry-grade visuals that inspire, engage, and convert brand metrics."
                </p>
              </div>
            </motion.div>
          </div>

          {/* Right Narrative Content */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <h3 className="text-xl md:text-2xl font-sans font-bold text-white">
                Who I Am & What I Master
              </h3>
              <p className="text-zinc-300 leading-relaxed text-sm md:text-base font-sans">
                {PERSONAL_INFO.aboutMe}
              </p>
              <p className="text-zinc-400 leading-relaxed text-sm font-sans">
                By integrating professional production tools with highly adaptive, next-generation AI workflows (like Adobe Firefly, Claude, and Canva AI), I bridge the gap between creative visual artistry and accelerated speed-to-market. Whether you need a short film, corporate promotional material, or customized visual branding materials, I have you covered.
              </p>
            </div>

            {/* Creative Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5" id="creative-pillars-grid">
              {pillars.map((p, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="p-5 rounded-xl bg-zinc-950/50 border border-zinc-900/70 hover:border-zinc-800/80 transition-all duration-300 hover:bg-zinc-900/10 group"
                >
                  <div className="p-2.5 w-10 h-10 rounded-lg bg-zinc-900 border border-zinc-800/70 text-white flex items-center justify-center mb-3.5 group-hover:bg-zinc-800/50 transition-colors">
                    {p.icon}
                  </div>
                  <h4 className="font-sans font-bold text-white text-base mb-1.5">{p.title}</h4>
                  <p className="font-sans text-xs text-zinc-400 leading-relaxed">{p.desc}</p>
                </motion.div>
              ))}
            </div>

            {/* Quick credentials bullet bar */}
            <div className="pt-4 border-t border-zinc-900/80 grid grid-cols-2 gap-4">
              <div className="flex items-center space-x-2 text-zinc-300 text-xs">
                <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>Diploma Certified Graphic Designer</span>
              </div>
              <div className="flex items-center space-x-2 text-zinc-300 text-xs text-left">
                <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>1.5+ Years Studio Practice</span>
              </div>
              <div className="flex items-center space-x-2 text-zinc-300 text-xs">
                <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>Experienced Cam Operator</span>
              </div>
              <div className="flex items-center space-x-2 text-zinc-300 text-xs">
                <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>High-CTR YouTube Designs</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
