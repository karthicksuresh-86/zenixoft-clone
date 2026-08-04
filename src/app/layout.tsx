import type { Metadata } from "next";
import { Syne, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/layout/SmoothScroll";
import CustomCursor from "@/components/ui/CustomCursor";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  weight: ["400", "700", "800"],
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "ZENIXOFT | The Future, Engineered — AI & Digital Product Studio",
  description:
    "We create AI products, intelligent software, and digital experiences that redefine the future. Premium Awwwards-level design, 60FPS WebGL motion, and zero-trust engineering.",
  keywords: [
    "AI Agency",
    "Artificial Intelligence Solutions",
    "Custom Software Development",
    "WebGL Three.js Studio",
    "Next.js 15 Web Apps",
    "Enterprise AI Products",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${plusJakarta.variable} dark scroll-smooth`}
    >
      <body className="bg-[#050505] text-white antialiased selection:bg-[#4DA3FF]/30 selection:text-white overflow-x-hidden min-h-screen">
        <SmoothScroll>
          <CustomCursor />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
