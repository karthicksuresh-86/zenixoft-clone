"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, Search, Compass, Palette, Code2, Brain, ShieldCheck, Rocket, HeartHandshake, CheckCircle2 } from "lucide-react";

export default function ProcessSection() {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      num: "01",
      title: "Discovery",
      icon: Search,
      subtitle: "Deconstructing Requirements & Goals",
      description:
        "We immerse into your business domain, analyze target demographics, dissect legacy bottlenecks, and map out measurable KPI outcomes.",
      deliverable: "Strategic Blueprint & Technical Architecture Brief",
    },
    {
      num: "02",
      title: "Strategy",
      icon: Compass,
      subtitle: "AI & System Architecture Planning",
      description:
        "Designing the technology stack, selecting AI models (LLMs, vision, forecasting), setting cloud topologies, and defining milestone roadmaps.",
      deliverable: "Cloud Topology & Data Flow Specs",
    },
    {
      num: "03",
      title: "Design",
      icon: Palette,
      subtitle: "Apple-Grade UX & Motion Prototypes",
      description:
        "Crafting intuitive design systems, typography hierarchies, interactive 3D WebGL scenes, and linear user interfaces.",
      deliverable: "Figma Design System & High-Fi Prototypes",
    },
    {
      num: "04",
      title: "Development",
      icon: Code2,
      subtitle: "Clean Code & Microservices Synthesis",
      description:
        "Writing modular TypeScript, Rust, and Python code with rigorous CI/CD pipelines, unit testing, and sub-10ms response optimization.",
      deliverable: "Production Engine Codebase & API Suite",
    },
    {
      num: "05",
      title: "AI Integration",
      icon: Brain,
      subtitle: "Neural Model Fine-Tuning & RAG",
      description:
        "Embedding custom machine learning pipelines, vector database stores, and multi-agent AI swarms directly into user workflows.",
      deliverable: "Fine-Tuned AI Models & Vector Index",
    },
    {
      num: "06",
      title: "Testing",
      icon: ShieldCheck,
      subtitle: "Zero-Trust Security & Load Audits",
      description:
        "Rigorous automated end-to-end testing, high-frequency stress testing, accessibility checks, and penetration security audits.",
      deliverable: "SOC2 Security Audit & Load Test Certification",
    },
    {
      num: "07",
      title: "Launch",
      icon: Rocket,
      subtitle: "Zero-Downtime Global Deployment",
      description:
        "Deploying across multi-region edge cloud networks (AWS / Vercel / Kubernetes) with zero downtime and live telemetry monitoring.",
      deliverable: "Live Production Launch & Global DNS Edge",
    },
    {
      num: "08",
      title: "Support",
      icon: HeartHandshake,
      subtitle: "Continuous Optimization & AI Upgrades",
      description:
        "24/7 proactive infrastructure monitoring, model retraining on new data streams, and continuous feature expansion.",
      deliverable: "24/7 SLA Guarantee & Monthly AI Fine-Tuning",
    },
  ];

  return (
    <section id="process" className="relative py-28 bg-[#0D0D0D] overflow-hidden">
      {/* Ambient Lighting */}
      <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-[#4DA3FF]/10 rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-[#00F5FF] uppercase tracking-widest mb-4">
            <Sparkles className="w-3.5 h-3.5" /> 8-STEP ENGINE ROADMAP
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold uppercase tracking-tight text-white mb-6">
            The ZENIXOFT <span className="text-gradient-cyan">Execution Methodology</span>
          </h2>
          <p className="text-gray-400 text-base leading-relaxed">
            An audited, systematic journey from initial discovery to global deployment and continuous AI optimization.
          </p>
        </div>

        {/* Horizontal Process Steps Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 mb-12">
          {steps.map((step, idx) => {
            const IconComp = step.icon;
            const isActive = activeStep === idx;
            return (
              <button
                key={step.num}
                onClick={() => setActiveStep(idx)}
                data-magnetic="true"
                data-cursor="hover"
                className={`p-4 rounded-2xl flex flex-col items-center justify-center text-center transition-all duration-300 border ${
                  isActive
                    ? "bg-gradient-to-tr from-[#4DA3FF]/30 to-[#00F5FF]/20 border-[#00F5FF] text-white shadow-[0_0_20px_rgba(0,245,255,0.3)] scale-105"
                    : "bg-white/5 border-white/10 text-gray-400 hover:text-white hover:border-white/20"
                }`}
              >
                <span className="text-[10px] font-mono text-[#00F5FF] mb-1">
                  {step.num}
                </span>
                <IconComp className={`w-5 h-5 mb-2 ${isActive ? "text-[#00F5FF]" : "text-gray-400"}`} />
                <span className="text-xs font-bold uppercase tracking-wider">
                  {step.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Selected Step Detail Display */}
        <motion.div
          key={activeStep}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="glass-panel p-8 sm:p-12 rounded-3xl max-w-4xl mx-auto border border-white/10"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 border-b border-white/10 pb-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-[#4DA3FF] to-[#00F5FF] p-[1px]">
                <div className="w-full h-full bg-[#050505] rounded-[15px] flex items-center justify-center text-[#00F5FF]">
                  {React.createElement(steps[activeStep].icon, { className: "w-7 h-7" })}
                </div>
              </div>
              <div>
                <span className="text-xs font-mono text-[#4DA3FF] uppercase tracking-widest">
                  PHASE {steps[activeStep].num} OF 08
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                  {steps[activeStep].title}
                </h3>
              </div>
            </div>

            <span className="px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-gray-300">
              {steps[activeStep].subtitle}
            </span>
          </div>

          <p className="text-gray-300 text-base sm:text-lg leading-relaxed mb-8">
            {steps[activeStep].description}
          </p>

          <div className="p-4 rounded-xl bg-[#00F5FF]/10 border border-[#00F5FF]/20 flex items-center gap-3">
            <CheckCircle2 className="w-5 h-5 text-[#00F5FF] flex-shrink-0" />
            <div>
              <span className="text-[10px] font-mono text-[#00F5FF] uppercase tracking-widest block">
                GUARANTEED PHASE DELIVERABLE
              </span>
              <span className="text-sm font-bold text-white">
                {steps[activeStep].deliverable}
              </span>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
