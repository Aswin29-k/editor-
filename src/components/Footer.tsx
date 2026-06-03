/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Camera, ChevronUp, MessageCircle, Heart } from 'lucide-react';

export default function Footer() {
  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const id = href.substring(1);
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

  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-zinc-950 border-t border-zinc-900 py-16 text-zinc-400 overflow-hidden">
      {/* Background Flare */}
      <div className="absolute bottom-0 right-[15%] w-80 h-80 bg-blue-600/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 space-y-12">
        
        {/* Core footer layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* Left Column Brand */}
          <div className="md:col-span-5 space-y-4">
            <a href="#hero" onClick={(e) => handleNavClick(e, '#hero')} className="flex items-center space-x-2.5 group">
              <div className="relative w-9 h-9 flex items-center justify-center rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-500 overflow-hidden shadow-[0_0_15px_rgba(59,130,246,0.2)]">
                <Camera className="w-4 h-4 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="font-sans font-bold text-white text-base tracking-wide uppercase">
                  Sakthinathan S
                </span>
                <span className="font-mono text-[9px] text-zinc-500 uppercase tracking-widest leading-none mt-0.5">
                  Creative Portfolio
                </span>
              </div>
            </a>
            <p className="font-sans text-xs md:text-sm leading-relaxed text-zinc-400 max-w-sm">
              "Creating Visual Experiences That Inspire, Engage, and Deliver Results."
            </p>
          </div>

          {/* Middle Column Quick Jumps */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="font-mono text-[9px] font-bold uppercase tracking-widest text-zinc-500">Curated Jumps</h4>
            <div className="grid grid-cols-2 gap-2 text-xs font-sans">
              <a href="#about" onClick={(e) => handleNavClick(e, '#about')} className="hover:text-white transition-colors duration-250">About Me</a>
              <a href="#skills" onClick={(e) => handleNavClick(e, '#skills')} className="hover:text-white transition-colors duration-250">Skills</a>
              <a href="#experience" onClick={(e) => handleNavClick(e, '#experience')} className="hover:text-white transition-colors duration-250">Timeline</a>
              <a href="#portfolio" onClick={(e) => handleNavClick(e, '#portfolio')} className="hover:text-white transition-colors duration-250">Portfolio</a>
              <a href="#services" onClick={(e) => handleNavClick(e, '#services')} className="hover:text-white transition-colors duration-250">Services</a>
              <a href="#contact" onClick={(e) => handleNavClick(e, '#contact')} className="hover:text-white transition-colors duration-250">Inquire</a>
            </div>
          </div>

          {/* Right Column quick trigger */}
          <div className="md:col-span-3 space-y-4 flex flex-col items-start md:items-end md:text-right">
            <h4 className="font-mono text-[9px] font-bold uppercase tracking-widest text-zinc-500">Back to Top</h4>
            <button
              onClick={handleScrollToTop}
              className="p-3 bg-zinc-900 hover:bg-zinc-850 hover:text-white border border-zinc-850 text-zinc-400 rounded-xl transition-all duration-300"
              aria-label="Back to Top"
            >
              <ChevronUp className="w-4 h-4" />
            </button>
          </div>

        </div>

        {/* Lower row details */}
        <div className="pt-8 border-t border-zinc-900 text-2xs font-mono font-medium text-zinc-500 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {year} Sakthinathan S. All digital assets curated.</p>
          <p className="flex items-center space-x-1">
            <span>Crafted with</span>
            <Heart className="w-3.5 h-3.5 text-red-500/80 fill-current" />
            <span>using Tailwind & React</span>
          </p>
        </div>

      </div>
    </footer>
  );
}
