"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, Zap, ShieldCheck, Cpu, Globe, Rocket, Check, X } from "lucide-react";

export default function WhySection() {
  const [comparisonTab, setComparisonTab] = useState<"agency" | "zenixoft">("zenixoft");

  const comparisonFeatures = [
    {
      label: "Development Velocity",
      traditional: "Months of manual coding & linear sprints",
      zenixoft: "10x Faster with AI Code Synthesis & Automated Testing",
    },
    {
      label: "Architecture Standard",
      traditional: "Monolithic software, prone to bottlenecks",
      zenixoft: "Zero-Trust Cloud Microservices & Distributed Edge AI",
    },
    {
      label: "Design Quality",
      traditional: "Generic templates & repetitive component libraries",
      zenixoft: "Apple-Grade Custom Aesthetics & 60FPS WebGL Motion",
    },
    {
      label: "Security & Encryption",
      traditional: "Basic SSL & reactive patch updates",
      zenixoft: "Quantum-Resilient End-to-End Encryption & SOC2 Standard",
    },
    {
      label: "System Intelligence",
      traditional: "Static databases & fixed logic rules",
      zenixoft: "Autonomous Neural Models & Self-Learning Algorithms",
    },
  ];

  const pillars = [
    {
      icon: Cpu,
      title: "AI-First DNA",
      description: "We build machine intelligence directly into every database, API endpoint, and user workflow.",
    },
    {
      icon: ShieldCheck,
      title: "Security-First",
      description: "Enterprise-grade encryption and zero-trust safeguards built from day zero.",
    },
    {
      icon: Rocket,
      title: "Sub-Second Speed",
      description: "Optimized pipelines delivering under 10ms execution across global edge nodes.",
    },
    {
      icon: Globe,
      title: "Global Quality",
      description: "Awwwards-winning visual design paired with robust silicon-valley level software engineering.",
    },
  ];

  return (
    <section id="why" className="relative py-28 bg-[#0D0D0D] overflow-hidden">
      {/* Background Ambient Glow */}
      <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-[#00F5FF]/10 rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-[#00F5FF] uppercase tracking-widest mb-4">
            <Sparkles className="w-3.5 h-3.5" /> THE ZENIXOFT DIFFERENCE
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold uppercase tracking-tight text-white mb-6">
            Why Forward-Thinking <br />
            <span className="text-gradient-cyan">Leaders Choose ZENIXOFT</span>
          </h2>
          <p className="text-gray-400 text-base leading-relaxed">
            See how our AI-powered development engine outperforms legacy software vendors and traditional agencies.
          </p>
        </div>

        {/* Pillar Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {pillars.map((item, idx) => (
            <div
              key={idx}
              className="glass-panel glass-panel-hover p-6 rounded-2xl border border-white/5 group"
            >
              <div className="w-12 h-12 rounded-xl bg-[#4DA3FF]/10 border border-[#4DA3FF]/20 flex items-center justify-center text-[#4DA3FF] mb-6 group-hover:scale-110 transition-transform">
                <item.icon className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-3">
                {item.title}
              </h3>
              <p className="text-xs text-gray-400 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Interactive Comparison Table */}
        <div className="glass-panel p-8 sm:p-12 rounded-3xl border border-white/10 max-w-5xl mx-auto">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 mb-10 pb-6 border-b border-white/10">
            <div>
              <span className="text-xs font-mono text-[#4DA3FF] tracking-widest uppercase">
                ENGINEERING COMPARISON
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-white mt-1">
                Traditional Agency vs. ZENIXOFT
              </h3>
            </div>

            {/* Toggle Switch */}
            <div className="flex bg-white/5 p-1 rounded-xl border border-white/10">
              <button
                onClick={() => setComparisonTab("agency")}
                className={`px-4 py-2 rounded-lg text-xs font-mono tracking-wider uppercase transition-all ${
                  comparisonTab === "agency"
                    ? "bg-red-500/20 text-red-400 font-bold border border-red-500/30"
                    : "text-gray-400"
                }`}
              >
                Traditional Agency
              </button>
              <button
                onClick={() => setComparisonTab("zenixoft")}
                className={`px-4 py-2 rounded-lg text-xs font-mono tracking-wider uppercase transition-all ${
                  comparisonTab === "zenixoft"
                    ? "bg-gradient-to-r from-[#4DA3FF] to-[#00F5FF] text-black font-bold shadow-[0_0_20px_rgba(77,163,255,0.4)]"
                    : "text-gray-400"
                }`}
              >
                ZENIXOFT Engine
              </button>
            </div>
          </div>

          <div className="space-y-6">
            {comparisonFeatures.map((feat, idx) => (
              <div
                key={idx}
                className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 rounded-xl bg-white/[0.02] border border-white/5 items-center"
              >
                <div className="font-mono text-sm font-bold text-white">
                  {feat.label}
                </div>

                <div className={`text-xs p-3 rounded-lg flex items-center gap-2 ${
                  comparisonTab === "agency"
                    ? "bg-red-500/10 text-red-300 border border-red-500/20 font-bold"
                    : "text-gray-500 line-through"
                }`}>
                  <X className="w-4 h-4 text-red-400 flex-shrink-0" />
                  {feat.traditional}
                </div>

                <div className={`text-xs p-3 rounded-lg flex items-center gap-2 ${
                  comparisonTab === "zenixoft"
                    ? "bg-[#00F5FF]/10 text-[#00F5FF] border border-[#00F5FF]/30 font-bold shadow-[0_0_15px_rgba(0,245,255,0.15)]"
                    : "text-gray-300"
                }`}>
                  <Check className="w-4 h-4 text-[#00F5FF] flex-shrink-0" />
                  {feat.zenixoft}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
