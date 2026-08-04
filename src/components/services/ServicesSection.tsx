"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Brain,
  Code2,
  Globe,
  Smartphone,
  Palette,
  Cloud,
  Shield,
  BarChart3,
  Building2,
  Sparkles,
  Megaphone,
  Video,
  FileText,
  Camera,
  Lightbulb,
  Cpu,
  ArrowRight,
  X,
  CheckCircle2,
} from "lucide-react";

export interface ServiceItem {
  id: string;
  title: string;
  category: "ai" | "dev" | "design" | "growth";
  icon: any;
  tagline: string;
  description: string;
  features: string[];
  caseStudy: string;
  techStack: string[];
}

export default function ServicesSection() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  const services: ServiceItem[] = [
    {
      id: "ai-solutions",
      title: "Artificial Intelligence Solutions",
      category: "ai",
      icon: Brain,
      tagline: "LLMs, Computer Vision & Predictive Engines",
      description:
        "Custom machine learning models, neural network pipelines, RAG frameworks, and autonomous AI agents designed to transform raw enterprise data into automated intelligence.",
      features: [
        "Proprietary LLM Fine-Tuning & RAG",
        "Autonomous Multi-Agent Swarms",
        "Real-Time Predictive Analytics",
        "Computer Vision & Pattern Recognition",
      ],
      caseStudy: "Automated financial risk detection pipeline for top European fintech with 99.4% accuracy.",
      techStack: ["Python", "PyTorch", "TensorFlow", "OpenAI", "LangChain", "Pinecone"],
    },
    {
      id: "custom-software",
      title: "Custom Software Development",
      category: "dev",
      icon: Code2,
      tagline: "Tailor-Made Enterprise Engines",
      description:
        "High-performance backend systems, distributed microservices, and specialized software tailored to complex enterprise requirements.",
      features: [
        "Distributed Microservices Architecture",
        "High-Frequency Data Pipelines",
        "Legacy Infrastructure Modernization",
        "Event-Driven API Ecosystems",
      ],
      caseStudy: "Built high-frequency order router processing 50,000 req/sec with sub-5ms latency.",
      techStack: ["Go", "Rust", "Node.js", "PostgreSQL", "Kafka", "Redis"],
    },
    {
      id: "web-dev",
      title: "Web Development",
      category: "dev",
      icon: Globe,
      tagline: "Next.js 15, WebGL & Awwwards-Grade Web Apps",
      description:
        "Ultra-fast, SEO-optimized web applications with modern styling, fluid micro-interactions, and 60FPS WebGL 3D visuals.",
      features: [
        "Next.js 15 & React 19 Architectures",
        "Three.js & Canvas 3D Interactions",
        "Sub-Second Core Web Vitals",
        "Headless CMS Integration",
      ],
      caseStudy: "Built luxury e-commerce web app resulting in +140% conversion rate.",
      techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Three.js", "GSAP", "Vercel"],
    },
    {
      id: "mobile-dev",
      title: "Mobile App Development",
      category: "dev",
      icon: Smartphone,
      tagline: "Native iOS & Android Perfection",
      description:
        "Fluid cross-platform and native mobile apps built with React Native and Swift/Kotlin, complete with biometric auth and offline-first syncing.",
      features: [
        "iOS (Swift) & Android (Kotlin)",
        "React Native & Flutter Engineering",
        "Offline-First Realtime Sync",
        "Biometric Security & Metal Graphics",
      ],
      caseStudy: "Engineered healthtech app with over 2M active monthly users and 4.9 App Store rating.",
      techStack: ["React Native", "Swift", "Kotlin", "GraphQL", "Firebase"],
    },
    {
      id: "ui-ux-design",
      title: "UI/UX Design",
      category: "design",
      icon: Palette,
      tagline: "Linear Simplicity & Apple-Level Quality",
      description:
        "Intuitive product design systems, user journeys, interactive wireframes, and luxury visual direction that delight users.",
      features: [
        "Comprehensive Design Systems",
        "Interactive Prototype Motion",
        "User Research & Journey Mapping",
        "Micro-Interactions & Haptic Design",
      ],
      caseStudy: "Redesigned SaaS dashboard reducing user onboarding dropoff by 68%.",
      techStack: ["Figma", "Rive", "Spline", "Principle", "Adobe CC"],
    },
    {
      id: "cloud-devops",
      title: "Cloud & DevOps",
      category: "dev",
      icon: Cloud,
      tagline: "AWS, Azure & Kubernetes Automation",
      description:
        "Zero-downtime CI/CD deployment pipelines, automated infrastructure as code (Terraform), and elastic multi-region cloud clustering.",
      features: [
        "Kubernetes & Docker Orchestration",
        "Infrastructure as Code (Terraform)",
        "Multi-Cloud Resiliency (AWS / Azure / GCP)",
        "Automated Zero-Downtime Deployments",
      ],
      caseStudy: "Migrated legacy monolith to Kubernetes, cutting monthly hosting costs by 42%.",
      techStack: ["AWS", "Docker", "Kubernetes", "Terraform", "GitHub Actions"],
    },
    {
      id: "cyber-security",
      title: "Cyber Security",
      category: "dev",
      icon: Shield,
      tagline: "Zero-Trust & Quantum-Grade Protection",
      description:
        "End-to-end security audits, automated penetration testing, encrypted storage layers, and SOC2 compliance readiness.",
      features: [
        "Zero-Trust Access Architecture",
        "Penetration Testing & Vulnerability Scans",
        "End-to-End Cryptography",
        "Compliance Readiness (SOC2 / GDPR)",
      ],
      caseStudy: "Secured decentralized vault holding over $100M in digital assets without incident.",
      techStack: ["Vault", "Wireshark", "BurpSuite", "OAuth2", "Zero-Trust"],
    },
    {
      id: "data-analytics",
      title: "Data Analytics",
      category: "ai",
      icon: BarChart3,
      tagline: "Real-Time Big Data Warehousing",
      description:
        "Streamlined data ingestion pipelines, BigQuery analytics warehouses, and executive dashboards with instant AI insights.",
      features: [
        "Real-Time Stream Processing",
        "BigQuery & Snowflake Architecture",
        "Custom Executive BI Dashboards",
        "Automated Data Cleaning & ETL",
      ],
      caseStudy: "Processed 10B+ daily log events for global logistics company in real time.",
      techStack: ["BigQuery", "Snowflake", "Apache Spark", "dbt", "Looker"],
    },
    {
      id: "enterprise-software",
      title: "Enterprise Software",
      category: "dev",
      icon: Building2,
      tagline: "ERP, CRM & Mission-Critical Workflows",
      description:
        "Scalable enterprise platforms built to automate mission-critical operations, supply chain logistics, and internal data sharing.",
      features: [
        "Custom ERP & CRM Engines",
        "Role-Based Access Control (RBAC)",
        "Legacy Database Migrations",
        "High-Availability SLA Guarantees",
      ],
      caseStudy: "Architected custom ERP for manufacturing conglomerate spanning 12 countries.",
      techStack: ["Node.js", "Java", "PostgreSQL", "GraphQL", "Redis"],
    },
    {
      id: "brand-identity",
      title: "Brand Identity",
      category: "design",
      icon: Sparkles,
      tagline: "Luxury Aesthetics & Iconic Brand Strategy",
      description:
        "Distinctive visual branding, typographic systems, motion styleguides, and luxury brand guidelines.",
      features: [
        "Iconic Logo Design & Wordmarks",
        "Typography & Color Systems",
        "3D Brand Asset Libraries",
        "Brand Strategy & Positioning",
      ],
      caseStudy: "Created brand identity for AI unicorn that raised $50M Series A.",
      techStack: ["Figma", "Illustrator", "Cinema 4D", "After Effects"],
    },
    {
      id: "digital-marketing",
      title: "Digital Marketing",
      category: "growth",
      icon: Megaphone,
      tagline: "Data-Driven Performance Growth",
      description:
        "Algorithmic user acquisition campaigns, SEO strategies, and conversion rate optimization (CRO) engines.",
      features: [
        "Technical SEO & Core Web Vitals Optimization",
        "Algorithmic Performance Marketing",
        "Funnel Optimization & A/B Testing",
        "Attribution Modeling & Analytics",
      ],
      caseStudy: "Scaled SaaS ARR from $1M to $5M in 12 months via data-driven campaigns.",
      techStack: ["Google Analytics 4", "PostHog", "Mixpanel", "Semrush"],
    },
    {
      id: "video-production",
      title: "Video Production",
      category: "design",
      icon: Video,
      tagline: "Cinematic Product Showcases",
      description:
        "Ultra-high-definition 3D video renders, promotional film cuts, and animated product feature teasers.",
      features: [
        "3D Motion Graphics & Visual FX",
        "Cinematic Product Commercials",
        "AI Video Generation & Editing",
        "Sound Design & Audio Engineering",
      ],
      caseStudy: "Produced launching video trailer viewed over 3M times on social channels.",
      techStack: ["Blender", "After Effects", "Premiere Pro", "DaVinci Resolve"],
    },
    {
      id: "content-creation",
      title: "Content Creation",
      category: "growth",
      icon: FileText,
      tagline: "High-Authority Technical Writing",
      description:
        "Authoritative technical whitepapers, blog publications, documentation hubs, and social storyboards.",
      features: [
        "Technical Whitepapers & Research Docs",
        "Developer Documentation Portals",
        "Thought Leadership Articles",
        "Interactive Storytelling Copy",
      ],
      caseStudy: "Wrote developer docs that reduced customer support ticket volume by 45%.",
      techStack: ["Notion", "MDX", "GitBook", "ReadMe"],
    },
    {
      id: "photography",
      title: "Photography",
      category: "design",
      icon: Camera,
      tagline: "Commercial Product & Studio Shots",
      description:
        "Luxury studio photography, hardware showcases, and team portraits crafted for premium brand positioning.",
      features: [
        "Studio Hardware Photography",
        "Executive Portraiture",
        "Lighting & Color Grading",
        "Digital Retouching",
      ],
      caseStudy: "Shot physical IoT product catalog for international luxury tech brand.",
      techStack: ["Lightroom", "Photoshop", "Capture One"],
    },
    {
      id: "consulting",
      title: "Consulting",
      category: "growth",
      icon: Lightbulb,
      tagline: "Strategic AI & Technology Advisory",
      description:
        "High-level CTO-as-a-Service advisory, AI integration roadmaps, security compliance reviews, and architecture audits.",
      features: [
        "AI Adoption Roadmaps",
        "Architecture & Codebase Audits",
        "CTO-as-a-Service & Advisory",
        "Cost Optimization & Benchmarking",
      ],
      caseStudy: "Advised enterprise board on AI migration saving 9 months of engineering time.",
      techStack: ["System Design", "Security Audit", "Cloud Cost Management"],
    },
    {
      id: "emerging-technologies",
      title: "Emerging Technologies",
      category: "ai",
      icon: Cpu,
      tagline: "Quantum Computing & Spatial Web",
      description:
        "Pioneering experimental tech including AR/VR spatial web apps, edge AI processing, and decentralized ledgers.",
      features: [
        "Spatial Web & AR/VR Experiences",
        "Edge AI & Embedded Neural Networks",
        "Decentralized Data Protocols",
        "Quantum Algorithm Explorations",
      ],
      caseStudy: "Built Vision Pro spatial product visualizer for luxury automotive brand.",
      techStack: ["WebXR", "CoreML", "WebGPU", "TensorFlow Lite"],
    },
  ];

  const filteredServices =
    activeCategory === "all"
      ? services
      : services.filter((s) => s.category === activeCategory);

  return (
    <section id="services" className="relative py-28 bg-[#0D0D0D] overflow-hidden">
      {/* Subtle Background Glow */}
      <div className="absolute top-1/3 right-0 w-80 h-80 bg-[#00F5FF]/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-[#4DA3FF] uppercase tracking-widest mb-4">
            <Sparkles className="w-3.5 h-3.5" /> OUR CAPABILITIES
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold uppercase tracking-tight text-white mb-6">
            Comprehensive <span className="text-gradient-cyan">AI & Engineering</span> Matrix
          </h2>
          <p className="text-gray-400 text-base leading-relaxed">
            From custom neural networks to Apple-grade user interfaces, we offer 16 specialized capabilities built to transform your business.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex justify-center flex-wrap gap-3 mb-14">
          {[
            { id: "all", label: "All Services (16)" },
            { id: "ai", label: "AI & Data Solutions" },
            { id: "dev", label: "Software & Cloud" },
            { id: "design", label: "Design & Creative" },
            { id: "growth", label: "Strategy & Growth" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveCategory(tab.id)}
              data-magnetic="true"
              data-cursor="hover"
              className={`px-5 py-2.5 rounded-xl text-xs font-mono tracking-wider uppercase transition-all duration-300 ${
                activeCategory === tab.id
                  ? "bg-[#4DA3FF] text-black font-bold shadow-[0_0_20px_rgba(77,163,255,0.4)]"
                  : "bg-white/5 border border-white/10 text-gray-400 hover:text-white"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Services Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <AnimatePresence>
            {filteredServices.map((service) => {
              const IconComponent = service.icon;
              return (
                <motion.div
                  key={service.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  onClick={() => setSelectedService(service)}
                  data-cursor="view"
                  data-cursor-text="EXPAND"
                  className="glass-panel glass-panel-hover p-6 rounded-2xl cursor-pointer flex flex-col justify-between border border-white/5 group"
                >
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[#00F5FF] group-hover:bg-[#00F5FF] group-hover:text-black transition-all duration-300 mb-6 shadow-sm">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-[#4DA3FF] transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-xs text-gray-400 font-mono mb-4">
                      {service.tagline}
                    </p>
                    <p className="text-gray-400 text-xs line-clamp-3 leading-relaxed mb-6">
                      {service.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-white/5 text-xs font-mono text-[#00F5FF] group-hover:text-white">
                    <span>EXPLORE SPECS</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

      </div>

      {/* Service Detail Modal */}
      <AnimatePresence>
        {selectedService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6"
            onClick={() => setSelectedService(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel max-w-2xl w-full p-8 sm:p-10 rounded-3xl relative border border-white/15 max-h-[90vh] overflow-y-auto"
            >
              <button
                onClick={() => setSelectedService(null)}
                className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-[#4DA3FF] to-[#00F5FF] p-[1px]">
                  <div className="w-full h-full bg-[#050505] rounded-[15px] flex items-center justify-center text-[#00F5FF]">
                    <selectedService.icon className="w-7 h-7" />
                  </div>
                </div>
                <div>
                  <span className="text-xs font-mono text-[#4DA3FF] uppercase tracking-widest">
                    SERVICE SPECIFICATION
                  </span>
                  <h3 className="text-2xl font-bold text-white">
                    {selectedService.title}
                  </h3>
                </div>
              </div>

              <p className="text-gray-300 leading-relaxed mb-8">
                {selectedService.description}
              </p>

              <div className="mb-8">
                <h4 className="text-sm font-mono text-[#00F5FF] uppercase tracking-wider mb-4">
                  CORE DELIVERABLES
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {selectedService.features.map((feat, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-sm text-gray-200">
                      <CheckCircle2 className="w-4 h-4 text-[#4DA3FF] flex-shrink-0" />
                      {feat}
                    </div>
                  ))}
                </div>
              </div>

              <div className="mb-8 p-4 rounded-xl bg-white/5 border border-white/10">
                <h4 className="text-xs font-mono text-gray-400 uppercase tracking-wider mb-1">
                  MINI CASE STUDY
                </h4>
                <p className="text-sm text-gray-200 font-medium">
                  {selectedService.caseStudy}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-mono text-gray-400 uppercase tracking-wider mb-3">
                  TECHS & TOOLS
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedService.techStack.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 rounded-md bg-white/5 border border-white/10 text-xs font-mono text-[#00F5FF]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
