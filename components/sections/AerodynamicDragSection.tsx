'use client'

import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";

type FlowLineProps = {
  index: number;
  scrollYProgress: MotionValue<number>;
};

const FlowLine = ({ index, scrollYProgress }: FlowLineProps) => {
  const isTopHalf = index < 10;
  const distanceToCenter = Math.abs(index - 9.5);
  const bendAmount = 10 - distanceToCenter;
  const duration = 1 + (index % 5) * 0.4;
  const delay = (index % 7) * 0.2;

  const dynamicY = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [0, isTopHalf ? -bendAmount * 15 : bendAmount * 15, 0],
  );

  return (
    <motion.div
      className="w-full h-px bg-linear-to-r from-transparent via-white to-transparent opacity-30"
      style={{ y: dynamicY, filter: `blur(${Math.max(0, 3 - bendAmount)}px)` }}
    >
      <motion.div
        className="h-full w-[20%] bg-white shadow-[0_0_15px_white]"
        animate={{ x: ["-100vw", "100vw"] }}
        transition={{
          duration,
          repeat: Infinity,
          ease: "linear",
          delay,
        }}
      />
    </motion.div>
  );
};


export const AerodynamicDragSection = () => {
  const ref = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  // Morphing the height of a central invisble block to "push" lines away, simulating wind drag
  const centralObstacleHeight = useTransform(scrollYProgress, [0, 0.5, 1], ["0%", "80%", "0%"]);
  const glowOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0, 1, 0]);

  return (
    <section ref={ref} className="h-[250vh] bg-[#050505] relative border-t border-white/5 z-20">
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-center items-center bg-black">
        <div className="absolute top-10 text-center z-30 opacity-60 mix-blend-difference pointer-events-none">
          <h2 className="text-3xl md:text-5xl font-serif italic tracking-tighter text-white">
            Aerodynamic <span className="text-red-500 not-italic font-black">DRAG</span>
          </h2>
          <p className="text-xs font-mono tracking-widest mt-2 uppercase text-white/50">
            Fluid Displacement Simulation
          </p>
        </div>

        {/* The Wind Particles / Flow lines */}
        <div className="absolute inset-0 flex flex-col justify-between py-20 px-0 opacity-40 z-10 pointer-events-none perspective-1000">
          {[...Array(20)].map((_, i) => (
            <FlowLine key={i} index={i} scrollYProgress={scrollYProgress} />
          ))}
        </div>

        {/* Central "Car" Silhouette / Obstacle */}
        <motion.div
          style={{ height: centralObstacleHeight, opacity: glowOpacity }}
          className="z-20 w-[60vw] md:w-[40vw] max-w-2xl rounded-[100%] border border-red-500/20 shadow-[0_0_100px_rgba(220,38,38,0.2)] backdrop-blur-sm flex items-center justify-center overflow-hidden"
        >
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&w=800&q=80')] bg-cover bg-center opacity-30 mix-blend-screen grayscale"></div>
          <span className="relative z-10 text-white font-mono tracking-[0.5em] text-xs font-bold bg-black/50 px-4 py-2 rounded-full border border-white/10">
            COEFFICIENT 0.28cd
          </span>
        </motion.div>
      </div>
    </section>
  );
};