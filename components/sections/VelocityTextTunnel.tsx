'use client'
import { motion, useScroll, useTransform, useVelocity, useSpring } from "framer-motion";

export const VelocityTextTunnel = () => {
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 400 });
  const skewVelocity = useTransform(smoothVelocity, [-1000, 1000], [-15, 15]);

  const x1 = useTransform(scrollY, [0, 3000], ["0%", "-50%"]);
  const x2 = useTransform(scrollY, [0, 3000], ["-50%", "0%"]);

  return (
    <section
      aria-label="Velocity Stats"
      className="py-24 md:py-32 bg-[#050505] overflow-hidden border-t border-white/5 flex flex-col justify-center min-h-[50vh]"
    >
      <motion.div style={{ skewX: skewVelocity }} className="flex flex-col gap-2 md:gap-6 w-[200vw]">
        <motion.div style={{ x: x1 }} className="whitespace-nowrap flex">
          <h2
            className="text-[12vw] font-black text-transparent stroke-text-light uppercase tracking-tighter leading-none"
            aria-hidden="true"
          >
            Zero to Sixty in 2.4s &nbsp;•&nbsp; Zero to Sixty in 2.4s &nbsp;•&nbsp; Zero to Sixty in 2.4s
          </h2>
        </motion.div>
        <motion.div style={{ x: x2 }} className="whitespace-nowrap flex">
          <h2
            className="text-[12vw] font-black text-red-600/80 uppercase tracking-tighter leading-none"
            aria-hidden="true"
          >
            Naturally Aspirated V12 &nbsp;•&nbsp; Naturally Aspirated V12 &nbsp;•&nbsp; Naturally Aspirated
            V12
          </h2>
        </motion.div>
      </motion.div>
      <div className="sr-only">
        Stats: Zero to sixty in 2.4 seconds. Powered by a Naturally Aspirated V12 engine.
      </div>
    </section>
  );
};