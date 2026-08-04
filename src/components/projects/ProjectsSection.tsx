"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Sparkles, ExternalLink, ShieldAlert, Cpu, Layers, Activity, X } from "lucide-react";

export interface ProjectItem {
  id: string;
  title: string;
  client: string;
  category: "AI & ML" | "Enterprise Cloud" | "Cyber Security" | "Autonomous Systems";
  imageBg: string;
  accentColor: string;
  description: string;
  impact: string;
  year: string;
  tech: string[];
}

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const projects: ProjectItem[] = [
    {
      id: "neurogenesis",
      title: "NeuroGenesis AI Platform",
      client: "Aether Technologies",
      category: "AI & ML",
      imageBg: "from-[#4DA3FF]/30 via-[#00F5FF]/10 to-transparent",
      accentColor: "#00F5FF",
      description:
        "Autonomous multi-agent synthesis engine processing real-time clinical genomics and generating predictive diagnostic pathways for precision medicine.",
      impact: "+320% Processing Speed // $120M Valuated System",
      year: "2025",
      tech: ["Python", "PyTorch", "Next.js", "OpenAI", "BigQuery"],
    },
    {
      id: "vortex-cyber",
      title: "Vortex Cyber Shield",
      client: "Kinetix Defense Corp",
      category: "Cyber Security",
      imageBg: "from-blue-900/40 via-purple-900/20 to-transparent",
      accentColor: "#4DA3FF",
      description:
        "Zero-Trust threat intelligence platform detecting quantum-level intrusion vectors using decentralized anomaly detection algorithms.",
      impact: "Zero Intrusion Security Rate // 0.4ms Latency",
      year: "2025",
      tech: ["Rust", "Go", "WebAssembly", "Zero-Trust", "Docker"],
    },
    {
      id: "lumina-cloud",
      title: "Lumina Autonomous Grid",
      client: "Global Energy Syndicate",
      category: "Autonomous Systems",
      imageBg: "from-cyan-900/40 via-blue-900/20 to-transparent",
      accentColor: "#00F5FF",
      description:
        "Smart grid energy distribution system with real-time ML load balancing, predicting peak consumption and preventing power outages.",
      impact: "38% Energy Cost Reduction // 4.2M Users",
      year: "2026",
      tech: ["TypeScript", "Apache Spark", "Kubernetes", "AWS"],
    },
    {
      id: "apex-fintech",
      title: "Apex High-Frequency Trader",
      client: "Quantum Capital LLC",
      category: "Enterprise Cloud",
      imageBg: "from-indigo-900/40 via-cyan-900/20 to-transparent",
      accentColor: "#4DA3FF",
      description:
        "Ultra-low-latency financial trade execution dashboard with predictive market sentiment scoring powered by custom LLM pipelines.",
      impact: "50,000 req/sec Execution // $2.4B Daily Volume",
      year: "2026",
      tech: ["Next.js 15", "Go", "Redis", "Three.js", "Kafka"],
    },
  ];

  return (
    <section id="projects" className="relative py-28 bg-[#050505] overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-[#4DA3FF]/10 rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-[#00F5FF] uppercase tracking-widest mb-4">
              <Sparkles className="w-3.5 h-3.5" /> FEATURED SHOWCASE
            </div>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight text-white leading-tight">
              Selected Works & <br />
              <span className="text-gradient-blue">Digital Flagships</span>
            </h2>
          </div>
          <p className="text-gray-400 max-w-md text-sm md:text-base">
            Explore how we build transformative products that define industry leaders and set new standards in user experience.
          </p>
        </div>

        {/* Projects Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {projects.map((project) => (
            <motion.div
              key={project.id}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => setSelectedProject(project)}
              data-cursor="view"
              data-cursor-text="PROJECT"
              className="glass-panel rounded-3xl overflow-hidden cursor-pointer border border-white/10 group flex flex-col justify-between min-h-[420px] relative p-8 sm:p-10"
            >
              {/* Card Gradient Background Layer */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${project.imageBg} opacity-40 group-hover:opacity-70 transition-opacity duration-500 pointer-events-none`}
              />

              {/* Top Meta Header */}
              <div className="relative z-10 flex items-center justify-between">
                <span className="px-3.5 py-1 rounded-full bg-white/10 backdrop-blur-md text-[11px] font-mono text-white tracking-widest uppercase border border-white/10">
                  {project.category}
                </span>
                <span className="text-xs font-mono text-gray-400">
                  {project.year}
                </span>
              </div>

              {/* Core Content */}
              <div className="relative z-10 my-8">
                <span className="text-xs font-mono text-[#00F5FF] uppercase tracking-widest mb-2 block">
                  {project.client}
                </span>
                <h3 className="text-2xl sm:text-4xl font-extrabold text-white group-hover:text-[#4DA3FF] transition-colors mb-4">
                  {project.title}
                </h3>
                <p className="text-gray-300 text-sm sm:text-base leading-relaxed line-clamp-3 mb-6">
                  {project.description}
                </p>

                {/* Impact Badge */}
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-black/50 backdrop-blur-md border border-white/10 text-xs font-mono text-[#00F5FF]">
                  <Activity className="w-4 h-4" />
                  {project.impact}
                </div>
              </div>

              {/* Bottom Action Footer */}
              <div className="relative z-10 pt-6 border-t border-white/10 flex items-center justify-between text-xs font-mono text-gray-300 group-hover:text-white">
                <span>VIEW CASE STUDY</span>
                <div className="w-10 h-10 rounded-full bg-white/10 group-hover:bg-[#00F5FF] group-hover:text-black flex items-center justify-center transition-all duration-300">
                  <ArrowUpRight className="w-5 h-5" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Project Detail Full-Screen Drawer */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-2xl flex items-center justify-center p-4 sm:p-8"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 30 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel max-w-4xl w-full p-8 sm:p-12 rounded-3xl relative border border-white/20 max-h-[90vh] overflow-y-auto"
            >
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="flex items-center gap-3 mb-4">
                <span className="px-3.5 py-1 rounded-full bg-[#4DA3FF]/20 text-[#4DA3FF] text-xs font-mono border border-[#4DA3FF]/30">
                  {selectedProject.category}
                </span>
                <span className="text-xs font-mono text-gray-400">
                  CLIENT: {selectedProject.client}
                </span>
              </div>

              <h2 className="text-3xl sm:text-5xl font-extrabold text-white mb-6">
                {selectedProject.title}
              </h2>

              <p className="text-gray-300 text-lg leading-relaxed mb-8">
                {selectedProject.description}
              </p>

              <div className="p-6 rounded-2xl bg-gradient-to-r from-[#4DA3FF]/10 to-[#00F5FF]/10 border border-[#00F5FF]/30 mb-8">
                <h4 className="text-xs font-mono text-[#00F5FF] uppercase tracking-wider mb-2">
                  VERIFIED IMPACT METRIC
                </h4>
                <div className="text-xl sm:text-2xl font-bold font-mono text-white">
                  {selectedProject.impact}
                </div>
              </div>

              <div className="mb-8">
                <h4 className="text-xs font-mono text-gray-400 uppercase tracking-wider mb-3">
                  SYSTEM STACK
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tech.map((t, idx) => (
                    <span
                      key={idx}
                      className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-xs font-mono text-white"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-white/10 flex justify-end">
                <a
                  href="#contact"
                  onClick={() => setSelectedProject(null)}
                  className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-[#4DA3FF] to-[#00F5FF] text-black font-bold text-xs uppercase tracking-wider flex items-center gap-2 shadow-[0_0_25px_rgba(77,163,255,0.4)]"
                >
                  Build Similar Platform <ExternalLink className="w-4 h-4" />
                </a>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
