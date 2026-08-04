"use client";

import React, { useState } from "react";
import { Sparkles, Cpu, Layers, CheckCircle2 } from "lucide-react";
import TechOrbitCanvas from "../canvas/TechOrbitCanvas";

export default function TechStackSection() {
  const [selectedTech, setSelectedTech] = useState<{
    name: string;
    category: string;
    color: string;
  }>({
    name: "Next.js 15",
    category: "Fullstack Framework",
    color: "#FFFFFF",
  });

  const techBadges = [
    { name: "React 19", category: "Frontend Engine", color: "#61DAFB" },
    { name: "Next.js 15", category: "Fullstack Framework", color: "#FFFFFF" },
    { name: "Python", category: "AI & ML Core", color: "#3776AB" },
    { name: "TensorFlow", category: "Neural Modeling", color: "#FF6F00" },
    { name: "AWS", category: "Cloud Infrastructure", color: "#FF9900" },
    { name: "Azure", category: "Enterprise Cloud", color: "#0089D6" },
    { name: "Docker", category: "Containerization", color: "#2496ED" },
    { name: "Kubernetes", category: "Cluster Orchestration", color: "#326CE5" },
    { name: "OpenAI API", category: "Generative AI", color: "#10A37F" },
    { name: "Supabase", category: "Database & Auth", color: "#3ECF8E" },
    { name: "Node.js", category: "Runtime Backend", color: "#339933" },
    { name: "Three.js", category: "3D WebGL Graphics", color: "#00F5FF" },
    { name: "GSAP", category: "High-Performance Motion", color: "#88CE02" },
    { name: "Framer Motion", category: "React Animations", color: "#0055FF" },
  ];

  return (
    <section id="techstack" className="relative py-28 bg-[#050505] overflow-hidden">
      {/* Background Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gradient-to-tr from-[#4DA3FF]/10 to-[#00F5FF]/10 rounded-full blur-[200px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-[#00F5FF] uppercase tracking-widest mb-4">
            <Sparkles className="w-3.5 h-3.5" /> INTERACTIVE 3D ORBIT
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold uppercase tracking-tight text-white mb-4">
            Our Battle-Tested <br />
            <span className="text-gradient-blue">Technology Stack</span>
          </h2>
          <p className="text-gray-400 text-base leading-relaxed">
            Click or drag nodes in the 3D space below to inspect the framework ecosystem powering our enterprise engines.
          </p>
        </div>

        {/* 3D Orbit Display & Selected Node Details */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center mb-16">
          
          {/* Left Info Panel */}
          <div className="glass-panel p-8 rounded-3xl border border-white/10">
            <span className="text-xs font-mono text-[#4DA3FF] uppercase tracking-widest mb-2 block">
              SELECTED CORE NODE
            </span>
            <div className="flex items-center gap-3 mb-4">
              <div
                className="w-4 h-4 rounded-full shadow-lg"
                style={{ backgroundColor: selectedTech.color }}
              />
              <h3 className="text-2xl font-bold text-white">
                {selectedTech.name}
              </h3>
            </div>
            <p className="text-xs font-mono text-gray-400 uppercase tracking-wider mb-6">
              CATEGORY: {selectedTech.category}
            </p>
            <p className="text-gray-300 text-sm leading-relaxed mb-6">
              Integrated natively into ZENIXOFT&apos;s modular build pipelines for maximum scalability, zero latency, and production safety.
            </p>
            <div className="flex items-center gap-2 text-xs font-mono text-[#00F5FF]">
              <CheckCircle2 className="w-4 h-4" /> 100% PRODUCTION READY
            </div>
          </div>

          {/* Center 3D WebGL Canvas */}
          <div className="glass-panel rounded-3xl p-4 border border-white/10 relative overflow-hidden flex items-center justify-center">
            <div className="absolute top-4 left-4 text-[10px] font-mono text-gray-500 uppercase tracking-widest">
              3D ORBIT ENGINE // ROTATE & CLICK NODES
            </div>
            <TechOrbitCanvas onSelectTech={setSelectedTech} />
          </div>

          {/* Right Features List */}
          <div className="glass-panel p-8 rounded-3xl border border-white/10">
            <h4 className="text-lg font-bold text-white mb-4">
              Architecture Pillars
            </h4>
            <ul className="space-y-4 text-xs text-gray-300">
              <li className="flex items-start gap-3">
                <Cpu className="w-5 h-5 text-[#00F5FF] flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block font-mono">Real-Time AI Inference</strong>
                  Sub-10ms response times for on-device and cloud neural models.
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Layers className="w-5 h-5 text-[#4DA3FF] flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block font-mono">Modern Rendering</strong>
                  WebGL shaders and 60FPS Framer/GSAP motion choreography.
                </div>
              </li>
            </ul>
          </div>

        </div>

        {/* Tech Badges Grid */}
        <div className="flex flex-wrap justify-center gap-3">
          {techBadges.map((tech) => (
            <button
              key={tech.name}
              onClick={() => setSelectedTech(tech)}
              data-magnetic="true"
              data-cursor="hover"
              className={`px-4 py-2 rounded-xl text-xs font-mono tracking-wider transition-all duration-300 border ${
                selectedTech.name === tech.name
                  ? "bg-[#4DA3FF]/20 text-white border-[#4DA3FF] shadow-[0_0_15px_rgba(77,163,255,0.3)]"
                  : "bg-white/5 text-gray-400 border-white/10 hover:text-white hover:border-white/20"
              }`}
            >
              {tech.name}
            </button>
          ))}
        </div>

      </div>
    </section>
  );
}
