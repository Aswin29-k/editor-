/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, MapPin, Send, MessageCircle, Instagram, Linkedin, CheckCircle, AlertCircle } from 'lucide-react';
import { PERSONAL_INFO } from '../data';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: 'Professional Video Editing',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const services = [
    'Professional Video Editing',
    'Graphic & Poster Design',
    'Brand Identity Design',
    'Photography & Videography',
    'Social Media Management',
    'Other Custom Request'
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setSubmitStatus('error');
      return;
    }

    setIsSubmitting(true);
    // Simulate API transport
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');
      setFormData({
        name: '',
        email: '',
        service: 'Professional Video Editing',
        message: ''
      });
    }, 1500);
  };

  return (
    <section id="contact" className="relative py-24 bg-black overflow-hidden border-t border-zinc-900">
      {/* Dynamic light leaks */}
      <div className="absolute top-1/4 right-0 w-[450px] h-[450px] bg-indigo-600/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-600/5 blur-[110px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="font-mono text-xs text-blue-400 uppercase tracking-widest block mb-1">
            LET'S CHATTER
          </span>
          <h2 className="text-3xl md:text-5xl font-sans font-bold tracking-tight text-white">
            Initiate a Campaign
          </h2>
          <p className="text-sm font-sans text-zinc-400 mt-2 max-w-lg mx-auto leading-relaxed">
            Ready to scale your visual assets or structure custom film pacing? Fill out the brief or reach out directly on instant socials.
          </p>
        </div>

        {/* Master Grid layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start" id="contact-panel-wrapper">
          
          {/* Left Column: Coordinates & Quick channels */}
          <div className="lg:col-span-5 space-y-8 flex flex-col justify-between h-full">
            
            <div className="space-y-6">
              <h3 className="text-xl md:text-2xl font-sans font-bold text-white">
                Contact Coordinates
              </h3>
              <p className="text-sm font-sans text-zinc-400 leading-relaxed">
                Connect regarding immediate freelances, project commissions, contract video editing slots, or direct recruitment questions.
              </p>

              {/* Detail Items */}
              <div className="space-y-4" id="coordinates-detail-items">
                
                {/* Mail item */}
                <div className="flex items-start space-x-3.5">
                  <div className="p-3 rounded-xl bg-zinc-900 border border-zinc-850 text-blue-400 flex-shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-mono text-[9px] uppercase tracking-widest text-zinc-500 block">Direct Email</span>
                    <a
                      href={`mailto:${PERSONAL_INFO.contact.email}`}
                      className="font-sans text-sm font-bold text-white hover:text-blue-400 transition-colors"
                    >
                      {PERSONAL_INFO.contact.email}
                    </a>
                  </div>
                </div>

                {/* Phone item */}
                <div className="flex items-start space-x-3.5">
                  <div className="p-3 rounded-xl bg-zinc-900 border border-zinc-850 text-emerald-400 flex-shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-mono text-[9px] uppercase tracking-widest text-zinc-500 block">Phone Line</span>
                    <a
                      href={`tel:${PERSONAL_INFO.contact.phone}`}
                      className="font-sans text-sm font-bold text-white hover:text-emerald-400 transition-colors"
                    >
                      +91 {PERSONAL_INFO.contact.phone}
                    </a>
                  </div>
                </div>

                {/* Address item */}
                <div className="flex items-start space-x-3.5">
                  <div className="p-3 rounded-xl bg-zinc-900 border border-zinc-850 text-purple-400 flex-shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-mono text-[9px] uppercase tracking-widest text-zinc-500 block">Operational Base</span>
                    <span className="font-sans text-sm font-bold text-white leading-normal">
                      {PERSONAL_INFO.contact.address}
                    </span>
                  </div>
                </div>

              </div>
            </div>

            {/* Social handles panel */}
            <div className="space-y-4 pt-6 border-t border-zinc-900">
              <span className="font-mono text-[9px] uppercase tracking-widest text-zinc-500 block">Instant Channels</span>
              <div className="flex flex-wrap gap-3" id="instant-social-grid">
                
                {/* Whatsapp button */}
                <a
                  href={PERSONAL_INFO.contact.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2.5 rounded-xl bg-emerald-950/20 border border-emerald-900 hover:border-emerald-700 text-emerald-300 font-sans text-xs font-bold uppercase tracking-wider transition-colors flex items-center space-x-2"
                >
                  <MessageCircle className="w-4 h-4 fill-emerald-400/10" />
                  <span>WhatsApp</span>
                </a>

                {/* Direct email trigger */}
                <a
                  href={`mailto:${PERSONAL_INFO.contact.email}`}
                  className="px-4 py-2.5 rounded-xl bg-zinc-950 border border-zinc-850 hover:border-zinc-700 text-zinc-200 hover:text-white font-sans text-xs font-bold uppercase tracking-wider transition-colors flex items-center space-x-2"
                >
                  <Mail className="w-4 h-4" />
                  <span>Send Email</span>
                </a>

                {/* Instagram */}
                <a
                  href={PERSONAL_INFO.contact.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 rounded-xl bg-zinc-950 border border-zinc-850 text-pink-400 hover:text-white hover:border-zinc-700 hover:bg-zinc-900 transition-all duration-300"
                  aria-label="Instagram handle"
                >
                  <Instagram className="w-4.5 h-4.5" />
                </a>

                {/* LinkedIn */}
                <a
                  href={PERSONAL_INFO.contact.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 rounded-xl bg-zinc-950 border border-zinc-850 text-blue-400 hover:text-white hover:border-zinc-700 hover:bg-zinc-900 transition-all duration-300"
                  aria-label="LinkedIn profile"
                >
                  <Linkedin className="w-4.5 h-4.5" />
                </a>

              </div>
            </div>

          </div>

          {/* Right Column: Modern glass form panel */}
          <div className="lg:col-span-7 bg-zinc-900/40 p-6 md:p-8 rounded-2xl border border-zinc-900 hover:border-zinc-850/80 transition-all duration-300">
            <h3 className="text-xl font-sans font-bold text-white mb-6">Briefing Board</h3>
            
            <form onSubmit={handleSubmit} className="space-y-5" id="briefing-contact-form">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                
                {/* Name */}
                <div className="space-y-2">
                  <label htmlFor="name" className="font-mono text-[10px] text-zinc-500 uppercase tracking-widest block font-bold">Your Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="E.g., John Doe"
                    className="w-full px-4 py-3 rounded-xl bg-zinc-950 border border-zinc-905 focus:border-blue-500 font-sans text-sm text-white placeholder-zinc-650 transition-colors duration-250 outline-none"
                    required
                  />
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <label htmlFor="email" className="font-mono text-[10px] text-zinc-500 uppercase tracking-widest block font-bold">Your Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="E.g., client@brand.com"
                    className="w-full px-4 py-3 rounded-xl bg-zinc-950 border border-zinc-905 focus:border-blue-500 font-sans text-sm text-white placeholder-zinc-650 transition-colors duration-250 outline-none"
                    required
                  />
                </div>

              </div>

              {/* Service Select box */}
              <div className="space-y-2">
                <label htmlFor="service" className="font-mono text-[10px] text-zinc-500 uppercase tracking-widest block font-bold">Inquiry Target Scope</label>
                <div className="relative">
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-xl bg-zinc-950 border border-zinc-905 focus:border-blue-500 font-sans text-sm text-white transition-colors duration-250 outline-none appearance-none"
                  >
                    {services.map((srv, idx) => (
                      <option key={idx} value={srv} className="bg-zinc-950 text-white">
                        {srv}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Message */}
              <div className="space-y-2">
                <label htmlFor="message" className="font-mono text-[10px] text-zinc-500 uppercase tracking-widest block font-bold">Brief Details</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Describe your film requirements, video assets speed timelines, design rules, or general inquiry parameters..."
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl bg-zinc-950 border border-zinc-905 focus:border-blue-500 font-sans text-sm text-white placeholder-zinc-650 transition-colors duration-250 outline-none resize-none"
                  required
                />
              </div>

              {/* Feedback States indicator */}
              <AnimatePresence mode="wait">
                {submitStatus === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-900/60 text-emerald-300 flex items-start space-x-3 text-xs leading-relaxed"
                  >
                    <CheckCircle className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                    <div>
                      <strong className="block font-bold">Submission Confirmed!</strong>
                      Thank you! Sakthinathan S has safely received your campaign parameters and will response via email.
                    </div>
                  </motion.div>
                )}

                {submitStatus === 'error' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="p-4 rounded-xl bg-red-950/20 border border-red-900/60 text-red-350 flex items-start space-x-3 text-xs leading-relaxed"
                  >
                    <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0" />
                    <div>
                      <strong className="block font-bold">Incomplete Parameters</strong>
                      Please ensure Name, Email, and Brief Details fields are fully filled.
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Send trigger */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 disabled:opacity-50 text-white font-sans text-sm font-bold uppercase tracking-wider transition-all duration-300 hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center space-x-2"
                id="contact-form-submit-btn"
              >
                <span>{isSubmitting ? 'Staging Submission...' : 'Submit Inquiry'}</span>
                <Send className="w-4 h-4 ml-1" />
              </button>

            </form>
          </div>

        </div>

      </div>
    </section>
  );
}
