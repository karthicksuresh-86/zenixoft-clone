"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, Target, Compass, Award, Rocket, CheckCircle2 } from "lucide-react";

export default function AboutSection() {
  const [activeMilestone, setActiveMilestone] = useState(0);

  const milestones = [
    {
      year: "2020",
      title: "The Genesis",
      subtitle: "Founding & Core AI Lab",
      description:
        "ZENIXOFT was born out of a passion to bridge cutting-edge artificial intelligence research with real-world enterprise infrastructure. Founded by elite software architects and ML scientists.",
      badge: "ORIGIN",
      metrics: ["3 Founding Engineers", "1 Real-time NLP Engine"],
    },
    {
      year: "2022",
      title: "Scale & Autonomous Systems",
      subtitle: "Global Expansion & Enterprise Cloud",
      description:
        "Expanded into custom cloud-native architectures, autonomous agent workflows, and cyber-resilient web applications for Fortune 500 tech leaders.",
      badge: "EXPANSION",
      metrics: ["40+ Client Projects", "99.99% Cloud Uptime"],
    },
    {
      year: "2024",
      title: "Generative AI & Quantum Era",
      subtitle: "Full-Stack AI Transformation Engine",
      description:
        "Pioneered proprietary LLM fine-tuning pipelines, computer vision systems, and high-frequency data streaming platforms.",
      badge: "INNOVATION",
      metrics: ["$250M Client Valuation Boost", "15+ Proprietary Models"],
    },
    {
      year: "2026+",
      title: "The Next Architecture",
      subtitle: "Empowering World Leaders",
      description:
        "Today ZENIXOFT operates globally across San Francisco, London, Tokyo, and Dubai, delivering Apple-grade digital design and hyper-scalable software.",
      badge: "FUTURE",
      metrics: ["120+ Products Shipped", "Global Enterprise Standard"],
    },
  ];

  const stats = [
    { label: "Client Enterprise Value Created", value: "$500M+" },
    { label: "AI Model Precision Score", value: "99.9%" },
    { label: "Digital Products Built", value: "120+" },
    { label: "International Design Awards", value: "40+" },
  ];

  return (
    <section id="about" className="relative py-28 bg-[#050505] overflow-hidden">
      {/* Background Lighting Accent */}
      <div className="absolute top-1/2 -left-40 w-96 h-96 bg-[#4DA3FF]/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-10 -right-40 w-96 h-96 bg-[#00F5FF]/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-[#00F5FF] uppercase tracking-widest mb-4">
              <Sparkles className="w-3.5 h-3.5" /> ABOUT ZENIXOFT
            </div>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight text-white leading-tight">
              We Don&apos;t Predict The Future. <br />
              <span className="text-gradient-blue">We Architect It.</span>
            </h2>
          </div>
          <p className="text-gray-400 max-w-md text-sm md:text-base leading-relaxed">
            Helping ambitious startups and industry giants build AI-powered digital products that redefine entire markets.
          </p>
        </div>

        {/* Mission & Vision Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
          <div className="glass-panel glass-panel-hover p-8 md:p-10 rounded-3xl relative overflow-hidden group">
            <div className="w-12 h-12 rounded-2xl bg-[#4DA3FF]/10 border border-[#4DA3FF]/30 flex items-center justify-center text-[#4DA3FF] mb-6">
              <Target className="w-6 h-6" />
            </div>
            <span className="text-xs font-mono text-[#4DA3FF] tracking-widest uppercase mb-2 block">
              OUR MISSION
            </span>
            <h3 className="text-2xl font-bold text-white mb-4">
              Transforming Ambition Into Autonomous Digital Reality
            </h3>
            <p className="text-gray-400 leading-relaxed text-sm md:text-base">
              Our mission is to empower companies with AI-first software, Apple-grade design simplicity, and scalable cloud engines that eliminate friction and unlock exponential growth.
            </p>
          </div>

          <div className="glass-panel glass-panel-hover p-8 md:p-10 rounded-3xl relative overflow-hidden group">
            <div className="w-12 h-12 rounded-2xl bg-[#00F5FF]/10 border border-[#00F5FF]/30 flex items-center justify-center text-[#00F5FF] mb-6">
              <Compass className="w-6 h-6" />
            </div>
            <span className="text-xs font-mono text-[#00F5FF] tracking-widest uppercase mb-2 block">
              OUR VISION
            </span>
            <h3 className="text-2xl font-bold text-white mb-4">
              Setting The World Standard For Intelligent Engineering
            </h3>
            <p className="text-gray-400 leading-relaxed text-sm md:text-base">
              We envision a world where software thinks ahead, interfaces feel weightless, and digital products deliver instant value with zero latency and absolute security.
            </p>
          </div>
        </div>

        {/* Interactive Timeline */}
        <div className="mb-24">
          <div className="text-center mb-12">
            <span className="text-xs font-mono text-gray-400 tracking-widest uppercase block mb-2">
              EVOLUTION ROADMAP
            </span>
            <h3 className="text-2xl sm:text-4xl font-bold uppercase tracking-tight text-white">
              The Journey of Innovation
            </h3>
          </div>

          {/* Timeline Navigation Tabs */}
          <div className="flex justify-center flex-wrap gap-3 mb-10">
            {milestones.map((item, idx) => (
              <button
                key={item.year}
                onClick={() => setActiveMilestone(idx)}
                data-magnetic="true"
                data-cursor="hover"
                className={`px-6 py-3 rounded-xl font-mono text-sm tracking-wider uppercase transition-all duration-300 ${
                  activeMilestone === idx
                    ? "bg-gradient-to-r from-[#4DA3FF] to-[#00F5FF] text-black font-bold shadow-[0_0_25px_rgba(77,163,255,0.4)]"
                    : "bg-white/5 border border-white/10 text-gray-400 hover:text-white"
                }`}
              >
                {item.year} — {item.badge}
              </button>
            ))}
          </div>

          {/* Timeline Detail Card */}
          <motion.div
            key={activeMilestone}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="glass-panel p-8 sm:p-12 rounded-3xl max-w-4xl mx-auto border border-white/10"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 border-b border-white/10 pb-6">
              <div>
                <span className="text-[#00F5FF] font-mono text-sm font-bold tracking-widest uppercase">
                  {milestones[activeMilestone].year} // {milestones[activeMilestone].badge}
                </span>
                <h4 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
                  {milestones[activeMilestone].title}
                </h4>
              </div>
              <div className="px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-gray-300">
                {milestones[activeMilestone].subtitle}
              </div>
            </div>

            <p className="text-gray-300 leading-relaxed text-base sm:text-lg mb-8">
              {milestones[activeMilestone].description}
            </p>

            <div className="flex flex-wrap gap-4">
              {milestones[activeMilestone].metrics.map((m, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#4DA3FF]/10 text-[#4DA3FF] text-xs font-mono border border-[#4DA3FF]/20"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  {m}
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Animated Statistics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className="glass-panel p-6 rounded-2xl text-center border border-white/5 hover:border-[#00F5FF]/30 transition-colors"
            >
              <div className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-mono text-transparent bg-clip-text bg-gradient-to-r from-[#FFFFFF] via-[#4DA3FF] to-[#00F5FF] mb-2">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm text-gray-400 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
