"use client";

import React, { useState, useEffect } from "react";
import { ArrowUpRight, Sparkles, Send, Globe, Share2, Code, Terminal } from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [clocks, setClocks] = useState({
    sf: "",
    london: "",
    tokyo: "",
  });

  useEffect(() => {
    const updateTimes = () => {
      const now = new Date();
      setClocks({
        sf: now.toLocaleTimeString("en-US", { timeZone: "America/Los_Angeles", hour: "2-digit", minute: "2-digit" }),
        london: now.toLocaleTimeString("en-US", { timeZone: "Europe/London", hour: "2-digit", minute: "2-digit" }),
        tokyo: now.toLocaleTimeString("en-US", { timeZone: "Asia/Tokyo", hour: "2-digit", minute: "2-digit" }),
      });
    };

    updateTimes();
    const interval = setInterval(updateTimes, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="relative bg-[#050505] pt-24 pb-12 border-t border-white/10 overflow-hidden">
      {/* Background Lighting Accent */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#4DA3FF]/10 rounded-full blur-[200px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Section: Live Clocks & Newsletter */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-20 pb-16 border-b border-white/10">
          
          {/* Live City Clocks */}
          <div className="space-y-4">
            <span className="text-xs font-mono text-gray-400 uppercase tracking-widest block">
              GLOBAL TIMEZONES
            </span>
            <div className="grid grid-cols-3 gap-4 text-xs font-mono">
              <div className="glass-panel p-3 rounded-xl">
                <span className="text-gray-400 block text-[10px]">SAN FRANCISCO</span>
                <span className="text-white font-bold text-sm">{clocks.sf || "11:25 AM"}</span>
              </div>
              <div className="glass-panel p-3 rounded-xl">
                <span className="text-gray-400 block text-[10px]">LONDON</span>
                <span className="text-white font-bold text-sm">{clocks.london || "07:25 PM"}</span>
              </div>
              <div className="glass-panel p-3 rounded-xl">
                <span className="text-gray-400 block text-[10px]">TOKYO</span>
                <span className="text-white font-bold text-sm">{clocks.tokyo || "03:25 AM"}</span>
              </div>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="grid grid-cols-2 gap-8 text-xs font-mono uppercase tracking-wider">
            <div>
              <span className="text-gray-400 block mb-4">NAVIGATION</span>
              <ul className="space-y-2 text-gray-300">
                <li><a href="#about" className="hover:text-[#00F5FF] transition-colors">About Zenixoft</a></li>
                <li><a href="#services" className="hover:text-[#00F5FF] transition-colors">Services Catalog</a></li>
                <li><a href="#projects" className="hover:text-[#00F5FF] transition-colors">Selected Work</a></li>
                <li><a href="#why" className="hover:text-[#00F5FF] transition-colors">Why Choose Us</a></li>
              </ul>
            </div>
            <div>
              <span className="text-gray-400 block mb-4">CAPABILITIES</span>
              <ul className="space-y-2 text-gray-300">
                <li><a href="#services" className="hover:text-[#4DA3FF] transition-colors">AI & Neural Models</a></li>
                <li><a href="#services" className="hover:text-[#4DA3FF] transition-colors">Custom Software</a></li>
                <li><a href="#services" className="hover:text-[#4DA3FF] transition-colors">Cloud & Security</a></li>
                <li><a href="#services" className="hover:text-[#4DA3FF] transition-colors">Brand & UI/UX</a></li>
              </ul>
            </div>
          </div>

          {/* Newsletter Input */}
          <div>
            <span className="text-xs font-mono text-gray-400 uppercase tracking-widest block mb-4">
              AI INTELLIGENCE BRIEFING
            </span>
            {subscribed ? (
              <div className="p-4 rounded-xl bg-[#00F5FF]/10 border border-[#00F5FF]/30 text-xs font-mono text-[#00F5FF]">
                ✓ Subscribed to monthly AI Architecture Dispatch.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  required
                  placeholder="enter your email..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-[#00F5FF] transition-colors"
                />
                <button
                  type="submit"
                  className="px-4 py-3 rounded-xl bg-[#4DA3FF] text-black font-bold text-xs uppercase hover:bg-[#00F5FF] transition-colors"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>

        </div>

        {/* Massive Typography Brand Headline */}
        <div className="text-center mb-16 select-none overflow-hidden">
          <h1 className="text-[13vw] font-extrabold uppercase tracking-tighter leading-none text-transparent bg-clip-text bg-gradient-to-b from-white/20 via-white/5 to-transparent">
            ZENIXOFT
          </h1>
        </div>

        {/* Bottom Social & Copyright Line */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-8 border-t border-white/10 text-xs font-mono text-gray-500">
          <div>
            ZENIXOFT © 2026. THE FUTURE, ENGINEERED. ALL RIGHTS RESERVED.
          </div>

          <div className="flex items-center gap-4">
            <a
              href="#"
              data-magnetic="true"
              data-cursor="hover"
              className="w-9 h-9 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-gray-300 hover:text-white transition-colors"
              title="X / Twitter"
            >
              <Share2 className="w-4 h-4" />
            </a>
            <a
              href="#"
              data-magnetic="true"
              data-cursor="hover"
              className="w-9 h-9 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-gray-300 hover:text-white transition-colors"
              title="LinkedIn"
            >
              <Globe className="w-4 h-4" />
            </a>
            <a
              href="#"
              data-magnetic="true"
              data-cursor="hover"
              className="w-9 h-9 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-gray-300 hover:text-white transition-colors"
              title="GitHub"
            >
              <Code className="w-4 h-4" />
            </a>
            <a
              href="#"
              data-magnetic="true"
              data-cursor="hover"
              className="w-9 h-9 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-gray-300 hover:text-white transition-colors"
              title="Dribbble"
            >
              <Terminal className="w-4 h-4" />
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
