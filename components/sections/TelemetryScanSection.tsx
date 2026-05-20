'use client'

import { motion, useScroll, useTransform, useMotionTemplate } from "framer-motion";
import { useRef } from "react";


export const TelemetryScanSection = () => {
  const ref = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const scanYPercent = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const scanYPixels = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const clipPath = useMotionTemplate`polygon(0% calc(${scanYPercent}% - 15%), 100% calc(${scanYPercent}% - 15%), 100% calc(${scanYPercent}% + 15%), 0% calc(${scanYPercent}% + 15%))`;

  return (
    <section
      id="specs"
      ref={ref}
      aria-label="Telemetry Scan"
      className="h-[200vh] bg-black relative border-t border-white/5 z-20"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center bg-black">
        <div
          className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1518982540400-d6216a695133?auto=format&fit=crop&w=2000&q=80')] bg-cover bg-center opacity-20 filter grayscale invert z-0"
          aria-hidden="true"
        ></div>
        <motion.div
          className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1518982540400-d6216a695133?auto=format&fit=crop&w=2000&q=80')] bg-cover bg-center z-10 mix-blend-screen"
          style={{ clipPath, filter: "sepia(100%) hue-rotate(300deg) saturate(300%) brightness(150%)" }}
          aria-hidden="true"
        />
        <motion.div
          style={{ top: scanYPixels }}
          className="absolute left-0 right-0 h-[2px] bg-red-500 shadow-[0_0_30px_rgba(220,38,38,1),0_0_10px_rgba(255,255,255,0.8)] z-20"
          aria-hidden="true"
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-30">
          <h2 className="text-5xl md:text-7xl font-bold text-white tracking-tighter drop-shadow-lg mix-blend-difference">
            Diagnostic <span className="font-serif italic text-gray-400 font-light">Scan</span>
          </h2>
          <p className="text-white/60 font-mono tracking-[0.3em] uppercase text-xs mt-4">
            Structural integrity verified
          </p>
        </div>
      </div>
    </section>
  );
};