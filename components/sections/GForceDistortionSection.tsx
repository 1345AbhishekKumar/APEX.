'use client'
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";


export const GForceDistortionSection = () => {
  const ref = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });

  const skewX = useTransform(scrollYProgress, [0, 0.5, 1], [45, 0, -45]);
  const scaleX = useTransform(scrollYProgress, [0, 0.5, 1], [2, 1, 2]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  return (
    <section
      ref={ref}
      aria-hidden="true"
      className="relative py-32 md:py-64 bg-[#050505] overflow-hidden flex flex-col items-center justify-center border-t border-white/5 select-none"
    >
      <motion.div
        style={{ skewX, scaleX, opacity }}
        className="flex flex-col items-center text-center transform-gpu"
      >
        <h2 className="text-[15vw] md:text-[12vw] font-black italic text-transparent stroke-text-light uppercase tracking-tighter leading-none">
          PULLING
        </h2>
        <h2 className="text-[15vw] md:text-[12vw] font-black italic text-red-600 uppercase tracking-tighter leading-none -mt-4 md:-mt-8">
          G-FORCE
        </h2>
      </motion.div>
    </section>
  );
};