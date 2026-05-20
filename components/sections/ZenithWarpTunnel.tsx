'use client'
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export const ZenithWarpTunnel = () => {
  const ref = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  return (
    <section
      ref={ref}
      aria-hidden="true"
      className="h-[300vh] bg-[#000] relative border-t border-white/5 z-20"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center bg-black preserve-3d perspective-1500">
        {/* Deep Tunnel Radial Glow */}
        <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_center,rgba(220,38,38,0.15)_0%,transparent_70%)] pointer-events-none" />

        {/* Render 25 depth rings that fly past the camera based on scroll */}
        {[...Array(25)].map((_, i) => {
          // Map each ring deeper into the Z-axis
          const startZ = i * -600;
          // As we scroll to 1, move them 10000px towards the camera
          const endZ = startZ + 12000;

          const z = useTransform(scrollYProgress, [0, 1], [startZ, endZ]);

          // Fade them out as they clip past the camera
          const opacity = useTransform(
            scrollYProgress,
            // Fade in slowly, fade out sharply at the end of their journey
            [0, (i / 25) * 0.8, Math.min(1, i / 25 + 0.2)],
            [0.1, 0.8, 0],
          );

          // Alternating rotation for a twisting tunnel effect
          const rotateZ = useTransform(scrollYProgress, [0, 1], [0, i % 2 === 0 ? 180 : -180]);

          return (
            <motion.div
              key={i}
              style={{ translateZ: z, opacity, rotateZ }}
              className="absolute w-[80vw] md:w-[50vw] h-[80vw] md:h-[50vw] rounded-full border border-white/10 flex items-center justify-center preserve-3d will-change-transform shadow-[inset_0_0_40px_rgba(255,255,255,0.02)]"
            >
              {/* Add textual debris on some rings */}
              {i % 4 === 0 && (
                <div className="absolute top-0 text-white/20 font-serif italic text-2xl md:text-5xl tracking-tighter mix-blend-screen">
                  SPEED
                </div>
              )}
              {i % 6 === 0 && (
                <div className="absolute bottom-0 text-red-500/20 font-black text-3xl md:text-6xl tracking-tighter">
                  LIMIT
                </div>
              )}
            </motion.div>
          );
        })}

        {/* Central Typography HUD */}
        <div className="z-50 flex flex-col items-center justify-center pointer-events-none mix-blend-difference">
          <h2 className="text-6xl md:text-[8vw] font-black text-white tracking-tighter leading-none">
            TIME
            <br />
            <span className="font-serif italic text-transparent stroke-text-light font-light ml-8 md:ml-16">
              DILATION
            </span>
          </h2>
          <motion.p
            style={{ scale: useTransform(scrollYProgress, [0, 1], [1, 2]) }}
            className="text-red-500 font-mono tracking-[0.8em] text-xs mt-8 md:mt-12 bg-black/50 px-6 py-2 rounded-full backdrop-blur-sm"
          >
            APPROACHING ZENITH
          </motion.p>
        </div>
      </div>
    </section>
  );
};
