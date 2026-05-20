'use client'

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";


export const TheVaultSection = () => {
  const ref = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const leftX = useTransform(scrollYProgress, [0, 1], ["0%", "-100%"]);
  const rightX = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const scaleInner = useTransform(scrollYProgress, [0, 1], [0.8, 1.1]);
  const opacityInner = useTransform(scrollYProgress, [0, 0.4], [0, 1]);

  return (
    <section ref={ref} aria-label="The Vault" className="relative h-[250vh] bg-[#050505]">
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#050505]">
        <motion.div
          style={{ scale: scaleInner, opacity: opacityInner }}
          className="absolute inset-0 flex flex-col items-center justify-center z-0"
        >
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=2000&q=80')] bg-cover bg-center opacity-40 mix-blend-luminosity filter contrast-125"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-[#050505]"></div>
          <h2 className="relative z-10 text-5xl md:text-7xl font-black text-white tracking-tighter drop-shadow-[0_0_40px_rgba(220,38,38,0.8)]">
            UNCOMPROMISED
          </h2>
          <p className="relative z-10 text-red-500 font-mono tracking-[0.4em] text-sm mt-4 uppercase">
            The core of performance
          </p>
        </motion.div>
        <motion.div
          style={{ x: leftX, clipPath: "polygon(0% 0%, 50% 0%, 50% 100%, 0% 100%)" }}
          className="absolute inset-0 bg-black z-10 flex items-center justify-center border-r border-white/10"
        >
          <h2 className="text-[10vw] font-black text-white/10 select-none -translate-x-[25%]">V</h2>
        </motion.div>
        <motion.div
          style={{ x: rightX, clipPath: "polygon(50% 0%, 100% 0%, 100% 100%, 50% 100%)" }}
          className="absolute inset-0 bg-black z-10 flex items-center justify-center"
        >
          <h2 className="text-[10vw] font-black text-white/10 select-none translate-x-[25%]">AULT</h2>
        </motion.div>
        <div
          className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-red-600 shadow-[0_0_20px_red] z-20 opacity-50"
          aria-hidden="true"
        ></div>
      </div>
    </section>
  );
};