"use client";

import Image from "next/image";
import { useRef, useEffect } from "react";
import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";

export const DeconstructedArchitecture = () => {
  const shards = [
    {
      clipPath: "polygon(0% 0%, 35% 0%, 20% 45%, 0% 60%)",
      ox1: "-30vw",
      oy1: "-30vh",
      or1: -45,
      ox2: "-40vw",
      oy2: "10vh",
      or2: -90,
      px: -30,
      py: -20,
      f1: "grayscale(100%) blur(5px)",
      fm: "grayscale(0%) blur(0px)",
      f2: "grayscale(0%) blur(0px)",
    },
    {
      clipPath: "polygon(35% 0%, 75% 0%, 85% 35%, 50% 55%, 20% 45%)",
      ox1: "0vw",
      oy1: "-40vh",
      or1: 20,
      ox2: "10vw",
      oy2: "-50vh",
      or2: 60,
      px: 15,
      py: -35,
      f1: "sepia(100%) invert(0%)",
      fm: "sepia(0%) invert(0%)",
      f2: "sepia(0%) invert(100%)",
    },
    {
      clipPath: "polygon(75% 0%, 100% 0%, 100% 50%, 85% 35%)",
      ox1: "30vw",
      oy1: "-20vh",
      or1: 45,
      ox2: "40vw",
      oy2: "0vh",
      or2: 120,
      px: 40,
      py: -15,
      f1: "brightness(150%)",
      fm: "brightness(100%)",
      f2: "brightness(100%)",
    },
    {
      clipPath: "polygon(0% 60%, 20% 45%, 50% 55%, 30% 100%, 0% 100%)",
      ox1: "-30vw",
      oy1: "30vh",
      or1: -30,
      ox2: "-10vw",
      oy2: "40vh",
      or2: -60,
      px: -25,
      py: 30,
      f1: "invert(100%)",
      fm: "invert(0%)",
      f2: "invert(0%)",
    },
    {
      clipPath: "polygon(50% 55%, 85% 35%, 100% 50%, 100% 100%, 30% 100%)",
      ox1: "30vw",
      oy1: "30vh",
      or1: 35,
      ox2: "30vw",
      oy2: "40vh",
      or2: 90,
      px: 30,
      py: 40,
      f1: "hue-rotate(-90deg)",
      fm: "hue-rotate(0deg)",
      f2: "hue-rotate(0deg)",
    },
  ];

  const containerRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end end"] });
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { damping: 20, stiffness: 100 });
  const smoothY = useSpring(mouseY, { damping: 20, stiffness: 100 });

  useEffect(() => {
    const handleMouseMove = (e: globalThis.MouseEvent) => {
      mouseX.set((e.clientX / window.innerWidth) * 2 - 1);
      mouseY.set((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("mousemove", handleMouseMove, { passive: true }); // Optimized: using passive event listener
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  const controlledOpacity = useTransform(scrollYProgress, [0, 0.2, 0.35, 0.5], [0, 1, 1, 0]);
  const controlledScale = useTransform(scrollYProgress, [0, 0.35], [1.2, 1]);
  const controlledY = useTransform(scrollYProgress, [0, 0.35], ["20%", "0%"]);

  const chaosOpacity = useTransform(scrollYProgress, [0.5, 0.65, 0.8, 1], [0, 0, 1, 1]);
  const chaosScale = useTransform(scrollYProgress, [0.65, 1], [0.8, 1.2]);
  const chaosY = useTransform(scrollYProgress, [0.65, 1], ["0%", "-20%"]);

  const wireframeRotate = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const wireframeScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1.2, 0.8]);

  return (
    <section
      ref={containerRef}
      aria-hidden="true"
      className="relative h-[400vh] bg-[#050505] text-white z-30 hidden md:block"
    >
      <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden">
        <motion.div
          style={{ rotate: wireframeRotate, scale: wireframeScale }}
          className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none"
        >
          <svg viewBox="0 0 100 100" className="w-[120vmin] h-[120vmin] overflow-visible">
            <circle
              cx="50"
              cy="50"
              r="45"
              fill="none"
              stroke="white"
              strokeWidth="0.2"
              strokeDasharray="2 4"
            />
            <circle cx="50" cy="50" r="35" fill="none" stroke="white" strokeWidth="0.1" />
            <circle
              cx="50"
              cy="50"
              r="25"
              fill="none"
              stroke="white"
              strokeWidth="0.2"
              strokeDasharray="1 6"
            />
            <path d="M 5 50 L 95 50 M 50 5 L 50 95" stroke="white" strokeWidth="0.1" />
            <rect
              x="15"
              y="15"
              width="70"
              height="70"
              fill="none"
              stroke="white"
              strokeWidth="0.1"
              transform="rotate(45 50 50)"
            />
          </svg>
        </motion.div>

        <div className="relative w-[90vw] h-[60vh] md:w-[60vw] md:h-[70vh] max-w-[1200px]">
          {shards.map((shard, idx) => {
            const x = useTransform(scrollYProgress, [0, 0.35, 0.65, 1], [shard.ox1, "0vw", "0vw", shard.ox2]);
            const y = useTransform(scrollYProgress, [0, 0.35, 0.65, 1], [shard.oy1, "0vh", "0vh", shard.oy2]);
            const rotate = useTransform(scrollYProgress, [0, 0.35, 0.65, 1], [shard.or1, 0, 0, shard.or2]);
            const filter = useTransform(
              scrollYProgress,
              [0, 0.35, 0.65, 1],
              [shard.f1, shard.fm, shard.fm, shard.f2],
            );
            const pX = useTransform(smoothX, (v) => v * shard.px);
            const pY = useTransform(smoothY, (v) => v * shard.py);

            return (
              <motion.div key={idx} style={{ x: pX, y: pY }} className="absolute inset-0 w-full h-full z-10">
                <motion.div
                  style={{ x, y, rotate, clipPath: shard.clipPath, filter }}
                  className="absolute inset-0 w-full h-full origin-center drop-shadow-[0_0_30px_rgba(220,38,38,0.2)]"
                >
                  <Image
                    src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=2800&q=80"
                    alt=""
                    fill
                    sizes="60vw"
                    className="object-cover absolute inset-0 w-full h-full"
                  />
                </motion.div>
              </motion.div>
            );
          })}
        </div>

        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none mix-blend-difference z-20 px-4">
          <motion.h2
            style={{ opacity: controlledOpacity, scale: controlledScale, y: controlledY }}
            className="text-[12vw] md:text-[8vw] font-serif tracking-tighter leading-none text-white text-center"
          >
            ENGINEERED
          </motion.h2>
          <motion.h2
            style={{ opacity: chaosOpacity, scale: chaosScale, y: chaosY }}
            className="text-[12vw] md:text-[8vw] font-serif tracking-tighter leading-none text-red-600 italic text-center"
          >
            POWER.
          </motion.h2>
        </div>

        <div className="absolute bottom-10 left-6 md:left-10 text-white/30 font-mono text-[10px] sm:text-xs uppercase tracking-[0.3em] z-30">
          Chassis Diagnostics
        </div>
      </div>
    </section>
  );
};