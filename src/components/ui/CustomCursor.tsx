"use client";

import React, { useEffect, useState } from "react";
import { motion, Variants } from "framer-motion";

export default function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
  const [cursorText, setCursorText] = useState("");
  const [cursorVariant, setCursorVariant] = useState<"default" | "hover" | "view" | "drag" | "magnetic">("default");
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const cursorTarget = target.closest("[data-cursor]") as HTMLElement | null;
      const magneticTarget = target.closest("[data-magnetic]") as HTMLElement | null;

      if (cursorTarget) {
        const type = cursorTarget.getAttribute("data-cursor") || "hover";
        const text = cursorTarget.getAttribute("data-cursor-text") || "";
        setCursorVariant(type as any);
        setCursorText(text);
      } else if (magneticTarget) {
        setCursorVariant("magnetic");
        setCursorText("");
      } else {
        setCursorVariant("default");
        setCursorText("");
      }
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
    };
  }, [isVisible]);

  if (typeof window === "undefined" || !isVisible) return null;

  const variants: Variants = {
    default: {
      x: mousePosition.x - 12,
      y: mousePosition.y - 12,
      height: 24,
      width: 24,
      backgroundColor: "rgba(77, 163, 255, 0.15)",
      borderColor: "rgba(77, 163, 255, 0.8)",
      borderWidth: "1.5px",
      mixBlendMode: "normal",
      transition: { type: "spring", stiffness: 800, damping: 35, mass: 0.2 },
    },
    hover: {
      x: mousePosition.x - 24,
      y: mousePosition.y - 24,
      height: 48,
      width: 48,
      backgroundColor: "rgba(0, 245, 255, 0.2)",
      borderColor: "rgba(0, 245, 255, 1)",
      borderWidth: "1px",
      transition: { type: "spring", stiffness: 600, damping: 30 },
    },
    view: {
      x: mousePosition.x - 40,
      y: mousePosition.y - 40,
      height: 80,
      width: 80,
      backgroundColor: "rgba(77, 163, 255, 0.9)",
      borderColor: "#00F5FF",
      borderWidth: "1px",
      transition: { type: "spring", stiffness: 500, damping: 28 },
    },
    drag: {
      x: mousePosition.x - 35,
      y: mousePosition.y - 35,
      height: 70,
      width: 70,
      backgroundColor: "rgba(13, 13, 13, 0.9)",
      borderColor: "#4DA3FF",
      borderWidth: "1.5px",
      transition: { type: "spring", stiffness: 500, damping: 28 },
    },
    magnetic: {
      x: mousePosition.x - 20,
      y: mousePosition.y - 20,
      height: 40,
      width: 40,
      backgroundColor: "rgba(255, 255, 255, 0.2)",
      borderColor: "#ffffff",
      borderWidth: "1.5px",
      transition: { type: "spring", stiffness: 700, damping: 25 },
    },
  };

  return (
    <>
      {/* Outer Cursor Ring / Capsule */}
      <motion.div
        className="fixed top-0 left-0 rounded-full pointer-events-none z-50 flex items-center justify-center backdrop-blur-[2px]"
        variants={variants}
        animate={cursorVariant}
      >
        {cursorText && (
          <span className="text-[10px] tracking-widest uppercase font-bold text-white px-2 py-1 select-none text-center">
            {cursorText}
          </span>
        )}
      </motion.div>

      {/* Inner Precision Dot */}
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 bg-[#00F5FF] rounded-full pointer-events-none z-50 shadow-[0_0_10px_#00F5FF]"
        animate={{
          x: mousePosition.x - 4,
          y: mousePosition.y - 4,
          scale: cursorVariant === "default" ? 1 : 0,
          opacity: cursorVariant === "default" ? 1 : 0,
        }}
        transition={{ type: "spring", stiffness: 1000, damping: 40 }}
      />
    </>
  );
}
