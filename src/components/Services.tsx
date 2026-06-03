/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Video, Layers, Laptop, Camera, Compass, Sparkles, Check, ArrowRight } from 'lucide-react';
import { SERVICES_LIST } from '../data';

export default function Services() {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Video':
        return <Video className="w-5 h-5 text-blue-400" />;
      case 'Layers':
        return <Layers className="w-5 h-5 text-indigo-400" />;
      case 'Laptop':
        return <Laptop className="w-5 h-5 text-purple-400" />;
      case 'Camera':
        return <Camera className="w-5 h-5 text-emerald-400" />;
      case 'Compass':
        return <Compass className="w-5 h-5 text-pink-400" />;
      case 'Sparkles':
        return <Sparkles className="w-5 h-5 text-amber-400" />;
      default:
        return <Video className="w-5 h-5 text-blue-400" />;
    }
  };

  const handleScrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elRect = el.getBoundingClientRect().top;
      const elementPosition = elRect - bodyRect;
      const offsetPosition = elementPosition - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="services" className="relative py-24 bg-black overflow-hidden border-t border-zinc-900">
      {/* Background visual graphics */}
      <div className="absolute top-1/3 left-0 w-80 h-80 rounded-full bg-blue-600/5 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-0 w-80 h-80 rounded-full bg-indigo-600/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Title */}
        <div className="text-center md:text-left mb-16">
          <span className="font-mono text-xs text-blue-400 uppercase tracking-widest block mb-1">
            EXPERTISE FOR HIRE
          </span>
          <h2 className="text-3xl md:text-5xl font-sans font-bold tracking-tight text-white">
            Professional Services
          </h2>
          <p className="text-sm font-sans text-zinc-400 mt-2 max-w-lg leading-relaxed">
            High-concept creative production backing your team or brand, engineered using the fast and precise content frameworks.
          </p>
        </div>

        {/* Bento/Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="services-grid">
          {SERVICES_LIST.map((srv, index) => (
            <motion.div
              key={srv.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-6 md:p-8 rounded-2xl bg-zinc-950/40 border border-zinc-900 hover:border-zinc-800/80 transition-all duration-300 hover:bg-zinc-900/10 group flex flex-col justify-between h-full"
            >
              
              <div className="space-y-4">
                {/* Header Icon & Title */}
                <div className="flex items-center space-x-3.5">
                  <div className="p-3 w-11 h-11 rounded-xl bg-zinc-900/80 border border-zinc-850 text-white flex items-center justify-center group-hover:bg-zinc-850/50 transition-colors">
                    {getIcon(srv.icon)}
                  </div>
                  <h3 className="font-sans font-bold text-lg text-white group-hover:text-blue-400 transition-colors">
                    {srv.title}
                  </h3>
                </div>

                {/* Description */}
                <p className="font-sans text-xs md:text-sm text-zinc-400 leading-relaxed">
                  {srv.description}
                </p>

                {/* Sub-deliverables panel */}
                <div className="pt-2">
                  <span className="font-mono text-[9px] text-zinc-500 uppercase tracking-widest block mb-2">
                    Key Deliverables:
                  </span>
                  <ul className="space-y-2">
                    {srv.deliverables.map((dl, dli) => (
                      <li key={dli} className="flex items-center text-xs text-zinc-300">
                        <Check className="w-3.5 h-3.5 text-blue-500 mr-2 flex-shrink-0" />
                        <span className="font-sans font-medium">{dl}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action trigger button */}
              <div className="pt-6 border-t border-zinc-900/60 mt-6">
                <button
                  onClick={handleScrollToContact}
                  className="inline-flex items-center font-sans text-xs font-bold text-zinc-400 group-hover:text-white transition-colors duration-300 uppercase tracking-wider"
                >
                  <span>Order Service</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-1.5 text-blue-400 group-hover:translate-x-1.5 transition-transform" />
                </button>
              </div>

            </motion.div>
          ))}
        </div>

        {/* Quick testimonial / conversion bar at bottom */}
        <div className="p-6 md:p-8 rounded-2xl bg-gradient-to-r from-zinc-950 via-zinc-900/50 to-zinc-950 border border-zinc-850 mt-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <h4 className="font-sans font-bold text-white text-base">Have a specialized custom request?</h4>
            <p className="font-sans text-xs text-zinc-400">Let's craft tailored color presets, narrative cuts, or physical designs for your target campaign.</p>
          </div>
          <button
            onClick={handleScrollToContact}
            className="px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-sans text-xs font-bold uppercase tracking-wider transition-colors shadow-lg shadow-blue-500/10"
          >
            Custom Project Booking
          </button>
        </div>

      </div>
    </section>
  );
}
