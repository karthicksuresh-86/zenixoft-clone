"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Quote, Star, ChevronLeft, ChevronRight } from "lucide-react";

export default function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      id: 1,
      quote:
        "ZENIXOFT completely reshaped our core engineering stack. Their custom AI models reduced our genome processing times from 14 hours to 8 minutes. The UX feel is pure Apple-level magic.",
      author: "Dr. Elena Rostova",
      role: "Chief Technology Officer",
      company: "Aether Genomics (San Francisco)",
      rating: 5,
    },
    {
      id: 2,
      quote:
        "Working with ZENIXOFT was the best decision of our company lifecycle. They delivered our high-frequency trading platform 3 weeks ahead of schedule with sub-5ms latency and zero downtime.",
      author: "Marcus Vance",
      role: "Managing Partner",
      company: "Quantum Capital LLC (London)",
      rating: 5,
    },
    {
      id: 3,
      quote:
        "The level of attention to motion, WebGL shaders, and security was astounding. Our global user retention shot up by 180% within 60 days of launch. Simply world-class.",
      author: "Kenji Sato",
      role: "Head of Product Design",
      company: "Kinetix Autonomous (Tokyo)",
      rating: 5,
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 7000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  return (
    <section className="relative py-28 bg-[#050505] overflow-hidden">
      {/* Background Lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#4DA3FF]/10 rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-[#00F5FF] uppercase tracking-widest mb-4">
            <Sparkles className="w-3.5 h-3.5" /> CLIENT REVIEWS & ENDORSEMENTS
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold uppercase tracking-tight text-white mb-4">
            Trusted By <span className="text-gradient-blue">Pioneering Leaders</span>
          </h2>
          <p className="text-gray-400 text-base leading-relaxed">
            See what global CTOs, product directors, and founders say about building with ZENIXOFT.
          </p>
        </div>

        {/* Testimonials Slider */}
        <div className="max-w-4xl mx-auto relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.5 }}
              className="glass-panel p-8 sm:p-14 rounded-3xl border border-white/10 relative"
            >
              <Quote className="w-12 h-12 text-[#4DA3FF]/30 mb-6" />

              {/* Star Rating */}
              <div className="flex items-center gap-1 mb-6 text-[#00F5FF]">
                {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#00F5FF]" />
                ))}
              </div>

              {/* Quote Text */}
              <p className="text-gray-200 text-lg sm:text-2xl font-light italic leading-relaxed mb-8">
                &ldquo;{testimonials[currentIndex].quote}&rdquo;
              </p>

              {/* Author Info */}
              <div className="flex items-center justify-between border-t border-white/10 pt-6">
                <div>
                  <h4 className="text-lg font-bold text-white">
                    {testimonials[currentIndex].author}
                  </h4>
                  <p className="text-xs font-mono text-[#00F5FF]">
                    {testimonials[currentIndex].role} — {testimonials[currentIndex].company}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Controls */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={() =>
                setCurrentIndex(
                  (prev) => (prev - 1 + testimonials.length) % testimonials.length
                )
              }
              data-magnetic="true"
              data-cursor="hover"
              className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-white/10 transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    currentIndex === idx
                      ? "w-8 bg-[#00F5FF]"
                      : "w-2 bg-white/20 hover:bg-white/40"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={() =>
                setCurrentIndex((prev) => (prev + 1) % testimonials.length)
              }
              data-magnetic="true"
              data-cursor="hover"
              className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-white/10 transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
