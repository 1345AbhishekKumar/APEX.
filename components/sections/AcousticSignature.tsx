'use client'
import { motion } from "framer-motion";
import { useState } from "react";

export const AcousticSignature = () => {
  const [rev, setRev] = useState(false);

  return (
    <motion.section
      animate={{ backgroundColor: rev ? "#1a0505" : "#050505" }}
      transition={{ duration: 0.3 }}
      aria-labelledby="acoustic-heading"
      className="py-32 md:py-48 relative overflow-hidden flex flex-col items-center justify-center border-t border-white/5 min-h-[70vh]"
    >
      <div className="relative z-20 text-center mb-16 md:mb-20 pointer-events-none px-6">
        <motion.h2
          id="acoustic-heading"
          animate={{ x: rev ? [-3, 3, -3, 3, 0] : 0, y: rev ? [-2, 2, -2, 2, 0] : 0 }}
          transition={{ repeat: rev ? Infinity : 0, duration: 0.1 }}
          className="text-4xl sm:text-5xl md:text-7xl font-bold text-white tracking-tight drop-shadow-lg"
        >
          Acoustic <span className="font-serif italic text-red-500 font-light">Signature</span>
        </motion.h2>
        <p className="text-gray-400 mt-4 md:mt-6 font-mono text-[10px] md:text-sm tracking-[0.2em] md:tracking-widest uppercase">
          The visceral scream of an unrestricted exhaust.
        </p>
      </div>

      <div
        onMouseEnter={() => setRev(true)}
        onMouseLeave={() => setRev(false)}
        onFocus={() => setRev(true)}
        onBlur={() => setRev(false)}
        tabIndex={0}
        className="relative w-48 h-48 md:w-64 md:h-64 flex items-center justify-center cursor-pointer group z-30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-full ignite-btn"
        aria-label="Rev the engine to hear acoustic signature"
      >
        <motion.div
          animate={{ scale: rev ? 0.8 : 1 }}
          className="absolute w-20 h-20 md:w-24 md:h-24 bg-red-600 rounded-full z-30 flex items-center justify-center shadow-[0_0_40px_rgba(220,38,38,0.6)]"
        >
          <span className="text-white font-bold text-[10px] md:text-xs tracking-widest group-hover:animate-pulse">
            IGNITE
          </span>
        </motion.div>
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              scale: rev ? [1, 3.5] : [1, 1.5],
              opacity: rev ? [0.8, 0] : [0.2, 0],
              borderWidth: rev ? ["6px", "1px"] : ["1px", "0px"],
            }}
            transition={{
              duration: rev ? 0.3 : 2,
              repeat: Infinity,
              delay: i * (rev ? 0.05 : 0.3),
              ease: "easeOut",
            }}
            className="absolute w-20 h-20 md:w-24 md:h-24 border-red-500 rounded-full pointer-events-none"
            aria-hidden="true"
          />
        ))}
      </div>
    </motion.section>
  );
};
