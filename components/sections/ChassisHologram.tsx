"use client"; // Optimized: Added missing use client directive

import { useRef, type MouseEvent } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";


export const ChassisHologram = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { damping: 30, stiffness: 200 });
  const springY = useSpring(mouseY, { damping: 30, stiffness: 200 });

  const bgX = useTransform(springX, [-1, 1], [-15, 15]);
  const bgY = useTransform(springY, [-1, 1], [-15, 15]);
  const midX = useTransform(springX, [-1, 1], [-30, 30]);
  const midY = useTransform(springY, [-1, 1], [-30, 30]);
  const fgX = useTransform(springX, [-1, 1], [-60, 60]);
  const fgY = useTransform(springY, [-1, 1], [-60, 60]);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current || window.matchMedia("(pointer: coarse)").matches) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      aria-labelledby="hologram-heading"
      className="py-24 md:py-40 bg-[#050505] border-t border-white/5 flex flex-col items-center justify-center px-6 perspective-1000 overflow-hidden min-h-[90vh]"
    >
      <div className="text-center mb-12 md:mb-16 reveal-up z-20 pointer-events-none">
        <h2 id="hologram-heading" className="text-4xl md:text-6xl font-bold text-white tracking-tight">
          Structural <span className="font-serif italic text-red-500 font-light">Integrity</span>
        </h2>
      </div>
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative w-full max-w-6xl aspect-[4/5] md:aspect-[21/9] rounded-[2rem] border border-white/10 bg-[#0a0a0a] overflow-hidden group cursor-crosshair shadow-[0_0_50px_rgba(0,0,0,0.8)] reveal-up reveal-delay-1"
      >
        <motion.div
          style={{ x: bgX, y: bgY }}
          className="absolute -inset-10 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:40px_40px] opacity-50"
          aria-hidden="true"
        />
        <motion.div
          style={{ x: midX, y: midY }}
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
          aria-hidden="true"
        >
          <Image
            src="https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&w=1200&q=80"
            alt=""
            width={1200}
            height={800}
            className="w-full md:w-[80%] h-[100%] md:h-[80%] object-cover md:rounded-xl opacity-60 mix-blend-screen filter grayscale brightness-150 contrast-125"
          />
        </motion.div>
        <motion.div
          style={{ x: fgX, y: fgY }}
          className="absolute inset-0 p-6 md:p-12 flex flex-col justify-between pointer-events-none"
        >
          <div className="flex justify-between w-full opacity-80">
            <span className="text-red-500 font-mono text-[10px] md:text-xs tracking-widest font-bold">
              X-RAY DIAGNOSTICS
            </span>
            <span className="text-white font-mono text-[10px] md:text-xs tracking-widest">SYS.ON</span>
          </div>
          <div className="mt-auto">
            <h3 className="text-4xl md:text-6xl font-black text-white tracking-tighter drop-shadow-[0_10px_20px_rgba(0,0,0,0.8)]">
              CARBON <br />
              <span className="font-serif italic text-gray-400 font-light">TUB</span>
            </h3>
            <p className="text-gray-300 mt-4 max-w-sm drop-shadow-md bg-black/60 md:bg-black/40 p-4 rounded-lg backdrop-blur-md border border-white/5 text-xs md:text-sm leading-relaxed">
              Hover to inspect. The central monocoque is baked in an autoclave to provide Formula 1 levels of
              torsional rigidity, protecting the driver at extraordinary speeds.
            </p>
          </div>
        </motion.div>
        <div
          className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_40%,rgba(0,0,0,0.9)_100%)] pointer-events-none"
          aria-hidden="true"
        ></div>
      </div>
    </section>
  );
};