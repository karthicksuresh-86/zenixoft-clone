"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, Send, CheckCircle2, MapPin, Mail, Phone, Globe, ArrowRight } from "lucide-react";
import GlobeCanvas from "../canvas/GlobeCanvas";
import confetti from "canvas-confetti";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    projectType: "AI Solutions",
    budget: "$50k - $100k",
    message: "",
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      try {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
          colors: ["#4DA3FF", "#00F5FF", "#FFFFFF"],
        });
      } catch (err) {
        // ignore confetti fallback
      }
    }, 1200);
  };

  return (
    <section id="contact" className="relative py-28 bg-[#0D0D0D] overflow-hidden">
      {/* Ambient Radial Background Glow */}
      <div className="absolute top-1/2 left-1/4 w-[600px] h-[600px] bg-[#00F5FF]/10 rounded-full blur-[200px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-[#00F5FF] uppercase tracking-widest mb-4">
            <Sparkles className="w-3.5 h-3.5" /> INITIATE PROJECT
          </div>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight text-white mb-6">
            Let&apos;s Build <span className="text-gradient-blue">Something Iconic</span>
          </h2>
          <p className="text-gray-400 text-base leading-relaxed">
            Ready to transform your vision into an AI-powered digital reality? Reach out to our senior architecture team today.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          {/* Left Form Column */}
          <div className="glass-panel p-8 sm:p-12 rounded-3xl border border-white/10 relative">
            {isSubmitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-16"
              >
                <div className="w-16 h-16 rounded-full bg-[#00F5FF]/20 text-[#00F5FF] border border-[#00F5FF] flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">
                  Project Brief Received
                </h3>
                <p className="text-gray-300 text-sm max-w-sm mx-auto mb-8">
                  Thank you, <span className="text-[#00F5FF] font-bold">{formData.name}</span>. One of our lead AI architects will analyze your brief and respond within 12 hours.
                </p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="px-6 py-2.5 rounded-xl bg-white/10 text-white text-xs font-mono uppercase tracking-wider hover:bg-white/20 transition-colors"
                >
                  Send Another Message
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-xs font-mono text-gray-400 uppercase tracking-widest mb-2">
                    YOUR NAME *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Sarah Jenkins"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-[#00F5FF] transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-gray-400 uppercase tracking-widest mb-2">
                    WORK EMAIL *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="sarah@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-[#00F5FF] transition-colors"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono text-gray-400 uppercase tracking-widest mb-2">
                      PROJECT CATEGORY
                    </label>
                    <select
                      value={formData.projectType}
                      onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-xl bg-[#111111] border border-white/10 text-white text-sm focus:outline-none focus:border-[#00F5FF] transition-colors"
                    >
                      <option value="AI Solutions">AI Solutions</option>
                      <option value="Custom Software">Custom Software</option>
                      <option value="Web Development">Web Development</option>
                      <option value="Mobile App">Mobile App</option>
                      <option value="UI/UX Design">UI/UX Design</option>
                      <option value="Cloud & DevOps">Cloud & DevOps</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-gray-400 uppercase tracking-widest mb-2">
                      ESTIMATED BUDGET
                    </label>
                    <select
                      value={formData.budget}
                      onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-xl bg-[#111111] border border-white/10 text-white text-sm focus:outline-none focus:border-[#00F5FF] transition-colors"
                    >
                      <option value="< $50k">&lt; $50k</option>
                      <option value="$50k - $100k">$50k - $100k</option>
                      <option value="$100k - $250k">$100k - $250k</option>
                      <option value="$250k+">$250k+</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono text-gray-400 uppercase tracking-widest mb-2">
                    PROJECT GOALS & BRIEF
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Describe your vision, timeline, and key requirements..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-[#00F5FF] transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  data-magnetic="true"
                  data-cursor="hover"
                  data-cursor-text="SUBMIT"
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-[#4DA3FF] to-[#00F5FF] text-black font-extrabold text-xs uppercase tracking-wider shadow-[0_0_30px_rgba(77,163,255,0.4)] hover:shadow-[0_0_45px_rgba(0,245,255,0.6)] transition-all duration-300 flex items-center justify-center gap-2 group"
                >
                  {isSubmitting ? (
                    <span>Transmitting Brief...</span>
                  ) : (
                    <>
                      Submit Project Brief <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Right Column: 3D Globe & Contact Hub Info */}
          <div className="flex flex-col gap-8">
            {/* Interactive 3D Globe Display */}
            <div className="glass-panel p-6 rounded-3xl border border-white/10 relative overflow-hidden text-center">
              <div className="text-xs font-mono text-gray-400 uppercase tracking-widest mb-2">
                GLOBAL HUBS // REAL-TIME NETWORK
              </div>
              <GlobeCanvas />
              <div className="flex justify-wrap justify-center gap-3 text-[10px] font-mono text-[#00F5FF]">
                <span>• SAN FRANCISCO</span>
                <span>• LONDON</span>
                <span>• TOKYO</span>
                <span>• DUBAI</span>
                <span>• SINGAPORE</span>
              </div>
            </div>

            {/* Direct Contact Details */}
            <div className="glass-panel p-8 rounded-3xl border border-white/10 space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#4DA3FF]/10 text-[#4DA3FF] flex items-center justify-center">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-mono text-gray-400">DIRECT INQUIRIES</div>
                  <div className="text-sm font-bold text-white">hello@zenixoft.com</div>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#00F5FF]/10 text-[#00F5FF] flex items-center justify-center">
                  <Globe className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-mono text-gray-400">GLOBAL DISPATCH</div>
                  <div className="text-sm font-bold text-white">Available Worldwide (24/7 SLA)</div>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
