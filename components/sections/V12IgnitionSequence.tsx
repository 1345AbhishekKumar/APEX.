'use client'

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export const V12IgnitionSequence = () => {
  const ref = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  // As user scrolls, the background pulses deeper red simulating RPM increase
  const bgColor = useTransform(scrollYProgress, [0, 0.5, 1], ["#050505", "#1a0000", "#050505"]);
  const scaleText = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1.2, 0.8]);
  const opacityText = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  // V12 Firing Order: 1, 7, 5, 11, 3, 9, 6, 12, 2, 8, 4, 10
  // Mapped to a delay sequence for the animation
  const firingOrder = [0, 6, 4, 10, 2, 8, 5, 11, 1, 7, 3, 9];

  return (
    <motion.section
      ref={ref}
      style={{ backgroundColor: bgColor }}
      className="h-[200vh] relative border-t border-white/5 z-20"
    >
      <div className="sticky top-0 h-screen w-full flex flex-col items-center justify-center overflow-hidden">
        {/* Background RPM Text */}
        <motion.h2
          style={{ scale: scaleText, opacity: opacityText }}
          className="absolute text-[15vw] font-black text-white/5 tracking-tighter mix-blend-overlay pointer-events-none select-none"
        >
          REDLINE
        </motion.h2>

        {/* 12 Kinetic Cylinders */}
        <div className="flex items-end gap-2 md:gap-4 h-48 md:h-64 z-10 w-full max-w-4xl px-4">
          {firingOrder.map((delayIndex, i) => (
            <motion.div
              key={i}
              animate={{
                height: ["20%", "100%", "20%"],
                backgroundColor: ["#111111", "#ef4444", "#111111"],
                boxShadow: [
                  "0 0 0px rgba(239,68,68,0)",
                  "0 0 40px rgba(239,68,68,0.8)",
                  "0 0 0px rgba(239,68,68,0)",
                ],
              }}
              transition={{
                duration: 0.6,
                repeat: Infinity,
                delay: delayIndex * 0.05,
                ease: "easeInOut",
              }}
              className="flex-1 w-full rounded-t-md md:rounded-t-lg border border-white/10"
            >
              <div className="w-full h-[2px] bg-white/30 mt-2"></div>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center z-10 gap-2">
          <span className="px-3 py-1 bg-white/10 rounded-full text-[10px] font-bold tracking-widest text-white border border-white/20">
            KINETIC ENGINE
          </span>
          <p className="text-red-500 font-mono tracking-[0.4em] uppercase text-xs">
            V12 Firing Sequence Active
          </p>
        </div>
      </div>
    </motion.section>
  );
};