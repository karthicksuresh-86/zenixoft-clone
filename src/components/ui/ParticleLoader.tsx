"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface ParticleLoaderProps {
  onComplete: () => void;
}

export default function ParticleLoader({ onComplete }: ParticleLoaderProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [progress, setProgress] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    // 1. Counter Logic
    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += Math.floor(Math.random() * 8) + 2;
      if (currentProgress >= 100) {
        currentProgress = 100;
        setProgress(100);
        clearInterval(interval);
        setTimeout(() => {
          setIsFinished(true);
          setTimeout(() => {
            onComplete();
          }, 800);
        }, 400);
      } else {
        setProgress(currentProgress);
      }
    }, 45);

    return () => clearInterval(interval);
  }, [onComplete]);

  useEffect(() => {
    // 2. WebGL/Canvas Digital DNA & Neural Assembly Canvas Animation
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    // Particle nodes for Neural Network & DNA
    const particleCount = 120;
    const particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      targetX: number;
      targetY: number;
      alpha: number;
    }> = [];

    const centerX = width / 2;
    const centerY = height / 2;

    for (let i = 0; i < particleCount; i++) {
      const angle = (i / particleCount) * Math.PI * 6;
      const radius = 60 + (i / particleCount) * 120;
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 1.5,
        vy: (Math.random() - 0.5) * 1.5,
        size: Math.random() * 2 + 1,
        targetX: centerX + Math.cos(angle) * radius,
        targetY: centerY + Math.sin(angle) * radius * 0.4 + (i - particleCount / 2) * 1.2,
        alpha: Math.random() * 0.7 + 0.3,
      });
    }

    let animationFrameId: number;
    let step = 0;

    const render = () => {
      step += 0.03;
      ctx.clearRect(0, 0, width, height);

      // Draw subtle DNA background grid
      ctx.strokeStyle = "rgba(77, 163, 255, 0.05)";
      ctx.lineWidth = 1;
      const spacing = 60;
      for (let x = 0; x < width; x += spacing) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }

      // Draw Neural connections between nearby particles
      for (let i = 0; i < particles.length; i++) {
        const p1 = particles[i];
        // Move towards target position based on loading progress
        const tFactor = Math.min(1, step * 0.1);
        p1.x += (p1.targetX - p1.x) * 0.03 * tFactor + (Math.random() - 0.5) * 0.5;
        p1.y += (p1.targetY - p1.y) * 0.03 * tFactor + Math.sin(step + i) * 0.4;

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 100) {
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            const lineAlpha = (1 - dist / 100) * 0.25;
            ctx.strokeStyle = `rgba(0, 245, 255, ${lineAlpha})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }

        // Draw particle dot
        ctx.beginPath();
        ctx.arc(p1.x, p1.y, p1.size, 0, Math.PI * 2);
        ctx.fillStyle = i % 2 === 0 ? "#4DA3FF" : "#00F5FF";
        ctx.shadowBlur = 10;
        ctx.shadowColor = "#00F5FF";
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <AnimatePresence>
      {!isFinished && (
        <motion.div
          className="fixed inset-0 z-[100] bg-[#050505] flex flex-col items-center justify-center overflow-hidden"
          initial={{ opacity: 1 }}
          exit={{ y: "-100%", transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }}
        >
          {/* Background Canvas */}
          <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none opacity-80" />

          {/* Central Logo & DNA Counter Content */}
          <div className="relative z-10 flex flex-col items-center select-none text-center px-4">
            {/* Animated Brand Emblem */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1 }}
              className="relative mb-8"
            >
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-[#4DA3FF]/20 via-[#00F5FF]/10 to-transparent border border-[#4DA3FF]/40 flex items-center justify-center backdrop-blur-md shadow-[0_0_50px_rgba(77,163,255,0.3)]">
                <span className="font-bold text-3xl tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-[#FFFFFF] via-[#4DA3FF] to-[#00F5FF]">
                  Z
                </span>
              </div>
              <motion.div
                className="absolute -inset-2 rounded-2xl border border-[#00F5FF]/30 pointer-events-none"
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              />
            </motion.div>

            {/* Title */}
            <h1 className="text-xl md:text-2xl font-bold tracking-[0.3em] uppercase text-white mb-2">
              ZENIXOFT
            </h1>
            <p className="text-xs text-gray-400 tracking-[0.25em] font-mono uppercase mb-8">
              System Neural Assembly // AI-Core Init
            </p>

            {/* Progress Bar Container */}
            <div className="w-64 md:w-80 h-[3px] bg-white/10 rounded-full overflow-hidden relative mb-4">
              <motion.div
                className="h-full bg-gradient-to-r from-[#4DA3FF] to-[#00F5FF] shadow-[0_0_15px_#00F5FF]"
                style={{ width: `${progress}%` }}
                transition={{ ease: "easeOut", duration: 0.1 }}
              />
            </div>

            {/* Percentage Display */}
            <div className="flex items-center gap-3 font-mono text-sm tracking-wider">
              <span className="text-[#00F5FF] font-bold">{progress.toString().padStart(3, "0")}%</span>
              <span className="text-gray-500">|</span>
              <span className="text-gray-400 text-xs uppercase tracking-widest">
                {progress < 30 ? "Synthesizing Neural Graph" : progress < 70 ? "Loading 3D Shaders" : "Activating Future Engine"}
              </span>
            </div>
          </div>

          {/* Corner Digital DNA Metadata */}
          <div className="absolute bottom-8 left-8 text-[10px] font-mono text-gray-600 tracking-widest uppercase hidden md:block">
            LATENCY: 0.8ms // GPU ACCELERATED 60FPS
          </div>
          <div className="absolute bottom-8 right-8 text-[10px] font-mono text-gray-600 tracking-widest uppercase hidden md:block">
            BUILD 2026.8 // SYSTEM ACTIVE
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
