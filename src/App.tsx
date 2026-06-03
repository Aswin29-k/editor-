/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useSpring } from 'motion/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Portfolio from './components/Portfolio';
import Services from './components/Services';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const navItems = [
    { label: 'About', href: '#about' },
    { label: 'Timeline', href: '#experience' },
    { label: 'Skills', href: '#skills' },
    { label: 'Portfolio', href: '#portfolio' },
    { label: 'Services', href: '#services' },
    { label: 'Contact', href: '#contact' }
  ];

  return (
    <div className="relative min-h-screen bg-black text-white selection:bg-blue-600/30 selection:text-blue-200 overflow-x-hidden">
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-blue-600 via-indigo-500 to-indigo-400 z-[100] origin-left shadow-[0_0_8px_rgba(59,130,246,0.5)]"
        style={{ scaleX }}
      />

      {/* Navigation Header */}
      <Navbar navItems={navItems} />

      {/* Main Pages Flow */}
      <main id="main-content-flow">
        {/* Cinematic landing hero */}
        <Hero />

        {/* Narrative introductions and values */}
        <About />

        {/* Experience Milestones & Educations */}
        <Experience />

        {/* Competencies Progress metrics */}
        <Skills />

        {/* Showcase Curated gallery */}
        <Portfolio />

        {/* Offerings and client grids */}
        <Services />

        {/* Direct client briefing and enquiry boards */}
        <Contact />
      </main>

      {/* Universal Footer blocks */}
      <Footer />
    </div>
  );
}
