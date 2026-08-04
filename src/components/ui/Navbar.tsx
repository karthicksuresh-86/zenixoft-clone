"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Volume2, VolumeX, Menu, X, ArrowUpRight, Sun, Moon } from "lucide-react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [audioActive, setAudioActive] = useState(false);
  const [themeMode, setThemeMode] = useState<"light" | "dark">("light");

  useEffect(() => {
    // Set default light bright theme as requested
    document.documentElement.classList.add("light");
    document.documentElement.classList.remove("dark");
  }, []);

  const toggleTheme = () => {
    if (themeMode === "light") {
      setThemeMode("dark");
      document.documentElement.classList.remove("light");
      document.documentElement.classList.add("dark");
    } else {
      setThemeMode("light");
      document.documentElement.classList.remove("dark");
      document.documentElement.classList.add("light");
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Work", href: "#projects" },
    { name: "Why Us", href: "#why" },
    { name: "Tech Stack", href: "#techstack" },
    { name: "Process", href: "#process" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          isScrolled ? "py-4" : "py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav
            className={`flex items-center justify-between px-6 py-3.5 rounded-2xl transition-all duration-500 ${
              isScrolled
                ? "bg-[#0D0D0D]/80 backdrop-blur-xl border border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.8)]"
                : "bg-transparent border border-transparent"
            }`}
          >
            {/* Brand Logo */}
            <a
              href="#"
              data-magnetic="true"
              data-cursor="hover"
              className="flex items-center gap-3 group"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#4DA3FF] to-[#00F5FF] p-[1px] shadow-[0_0_20px_rgba(0,245,255,0.4)] group-hover:scale-105 transition-transform duration-300">
                <div className="w-full h-full bg-[#050505] rounded-[11px] flex items-center justify-center">
                  <span className="font-bold text-lg text-white group-hover:text-[#00F5FF] transition-colors">
                    Z
                  </span>
                </div>
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-lg tracking-[0.15em] text-white uppercase group-hover:text-[#4DA3FF] transition-colors">
                  ZENIXOFT
                </span>
                <span className="text-[9px] font-mono text-gray-400 tracking-widest uppercase">
                  AI & Product Studio
                </span>
              </div>
            </a>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center gap-1 bg-white/[0.03] backdrop-blur-md px-4 py-1.5 rounded-full border border-white/5">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  data-magnetic="true"
                  data-cursor="hover"
                  className="px-4 py-2 text-xs font-medium uppercase tracking-wider text-gray-300 hover:text-white hover:bg-white/10 rounded-full transition-all duration-300"
                >
                  {link.name}
                </a>
              ))}
            </div>

            {/* Right Actions & CTA */}
            <div className="hidden md:flex items-center gap-3">
              {/* Engine Status Pill */}
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#4DA3FF]/10 border border-[#4DA3FF]/30 text-[10px] font-mono text-[#00F5FF] tracking-wider uppercase">
                <span className="w-2 h-2 rounded-full bg-[#00F5FF] animate-pulse" />
                <span className="hidden xl:inline">AI ENGINE</span> ACTIVE
              </div>

              {/* Theme Switcher Toggle (Bright / Dark) */}
              <button
                onClick={toggleTheme}
                data-magnetic="true"
                data-cursor="hover"
                className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-gray-300 hover:text-white transition-colors"
                title={themeMode === "light" ? "Switch to Dark Theme" : "Switch to Bright Light Theme"}
              >
                {themeMode === "light" ? (
                  <Sun className="w-4 h-4 text-amber-400 animate-spin-slow" />
                ) : (
                  <Moon className="w-4 h-4 text-[#00F5FF]" />
                )}
              </button>

              {/* Sound Toggle */}
              <button
                onClick={() => setAudioActive(!audioActive)}
                data-magnetic="true"
                data-cursor="hover"
                className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-gray-300 hover:text-white transition-colors"
                title={audioActive ? "Mute Audio" : "Enable Ambient Sound"}
              >
                {audioActive ? (
                  <Volume2 className="w-4 h-4 text-[#00F5FF]" />
                ) : (
                  <VolumeX className="w-4 h-4" />
                )}
              </button>

              {/* Primary CTA */}
              <a
                href="#contact"
                data-magnetic="true"
                data-cursor="hover"
                data-cursor-text="START"
                className="relative group overflow-hidden px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#4DA3FF] to-[#00F5FF] text-black font-bold text-xs uppercase tracking-wider shadow-[0_0_25px_rgba(77,163,255,0.4)] hover:shadow-[0_0_35px_rgba(0,245,255,0.6)] transition-all duration-300"
              >
                <span className="relative z-10 flex items-center gap-1.5">
                  Start Project <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </span>
                <span className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity" />
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </nav>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-30 bg-[#050505]/95 backdrop-blur-2xl pt-28 px-6 pb-10 flex flex-col justify-between lg:hidden"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link, idx) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-2xl font-bold uppercase tracking-wider text-gray-200 hover:text-[#00F5FF] transition-colors border-b border-white/5 pb-3"
                >
                  <span className="text-xs font-mono text-[#4DA3FF] mr-3">0{idx + 1}.</span>
                  {link.name}
                </a>
              ))}
            </div>

            <div className="flex flex-col gap-4">
              <button
                onClick={toggleTheme}
                className="w-full py-3 rounded-xl bg-white/10 text-white font-mono text-xs uppercase flex items-center justify-center gap-2"
              >
                {themeMode === "light" ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-[#00F5FF]" />}
                Toggle Theme ({themeMode.toUpperCase()})
              </button>

              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-[#4DA3FF] to-[#00F5FF] text-black font-bold text-center text-sm uppercase tracking-wider shadow-[0_0_30px_rgba(77,163,255,0.4)]"
              >
                Start Project
              </a>
              <div className="text-center text-xs text-gray-500 font-mono">
                ZENIXOFT © 2026 // THE FUTURE, ENGINEERED.
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
