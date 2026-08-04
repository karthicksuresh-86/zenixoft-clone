"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, ShieldCheck, Zap, Globe } from "lucide-react";
import AICoreCanvas from "../canvas/AICoreCanvas";

export default function Hero() {
  return (
    <section className="relative min-h-screen w-full flex items-center justify-center pt-24 pb-16 overflow-hidden bg-[#050505] bg-noise">
      {/* 3D WebGL Canvas Backdrop */}
      <AICoreCanvas />

      {/* Radial Gradient Ambient Lighting */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-[#4DA3FF]/15 to-[#00F5FF]/15 rounded-full blur-[140px] pointer-events-none" />

      {/* Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center flex flex-col items-center justify-center">
        
        {/* Top Tag / Pill */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.03] backdrop-blur-xl border border-white/10 shadow-[0_0_20px_rgba(77,163,255,0.2)] mb-8"
        >
          <Sparkles className="w-4 h-4 text-[#00F5FF] animate-pulse" />
          <span className="text-xs font-mono tracking-widest text-gray-300 uppercase">
            NEXT-GEN AI & ENTERPRISE SOFTWARE STUDIO
          </span>
        </motion.div>

        {/* Massive Cinematic Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tight text-white leading-[1.05] max-w-5xl uppercase mb-8"
        >
          Engineering <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFFFFF] via-[#4DA3FF] to-[#00F5FF]">
            Tomorrow&apos;s Digital
          </span>{" "}
          Intelligence
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-base sm:text-xl text-gray-400 max-w-2xl font-normal leading-relaxed mb-10"
        >
          We create AI products, intelligent software, and digital experiences that redefine the future.
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center gap-5 mb-16"
        >
          <a
            href="#contact"
            data-magnetic="true"
            data-cursor="hover"
            data-cursor-text="START"
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-[#4DA3FF] to-[#00F5FF] text-black font-extrabold text-sm uppercase tracking-wider shadow-[0_0_35px_rgba(77,163,255,0.5)] hover:shadow-[0_0_50px_rgba(0,245,255,0.7)] transition-all duration-300 flex items-center justify-center gap-2 group"
          >
            Start Your Project
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>

          <a
            href="#projects"
            data-magnetic="true"
            data-cursor="hover"
            data-cursor-text="WORK"
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-white/[0.04] backdrop-blur-md border border-white/10 hover:border-white/30 text-white font-bold text-sm uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2"
          >
            Explore Our Work
          </a>
        </motion.div>

        {/* Floating Feature Metric Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl w-full"
        >
          <div className="glass-panel p-4 rounded-xl flex items-center gap-3 border border-white/5">
            <div className="p-2.5 rounded-lg bg-[#4DA3FF]/10 text-[#4DA3FF]">
              <Zap className="w-5 h-5" />
            </div>
            <div className="text-left">
              <div className="text-sm font-bold text-white font-mono">Sub-10ms Latency</div>
              <div className="text-xs text-gray-400">Ultra-fast AI Pipelines</div>
            </div>
          </div>

          <div className="glass-panel p-4 rounded-xl flex items-center gap-3 border border-white/5">
            <div className="p-2.5 rounded-lg bg-[#00F5FF]/10 text-[#00F5FF]">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div className="text-left">
              <div className="text-sm font-bold text-white font-mono">Quantum Security</div>
              <div className="text-xs text-gray-400">Zero Trust Architecture</div>
            </div>
          </div>

          <div className="glass-panel p-4 rounded-xl flex items-center gap-3 border border-white/5">
            <div className="p-2.5 rounded-lg bg-purple-500/10 text-purple-400">
              <Globe className="w-5 h-5" />
            </div>
            <div className="text-left">
              <div className="text-sm font-bold text-white font-mono">Global Impact</div>
              <div className="text-xs text-gray-400">Deployable Worldwide</div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
