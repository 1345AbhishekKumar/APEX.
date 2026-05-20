"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";


export const TestimonialsSection = () => {
  const [current, setCurrent] = useState(0);
  const reviews = [
    {
      text: "The sound, the grip, the sheer violence of the acceleration—it was an unmatched weekend. APEX sets the standard.",
      author: "Marcus Vance",
      img: "1618843479313-40f8afb4b4d8",
    },
    {
      text: "Not only was the vehicle immaculate, but the concierge service anticipated every need. Absolute discretion.",
      author: "Elena R.",
      img: "1563720223185-11003d516935",
    },
  ];

  useEffect(() => {
    const int = setInterval(() => {
      setCurrent((c) => (c + 1) % reviews.length);
    }, 6000);
    return () => clearInterval(int);
  }, [reviews.length]);

  return (
    <section
      id="members"
      className="relative h-[60vh] md:h-[80vh] bg-[#050505] text-white flex items-center overflow-hidden border-t border-white/5 perspective-1000"
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0 bg-cover bg-center opacity-20 mix-blend-luminosity filter blur-sm"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-${reviews[current].img}?auto=format&fit=crop&w=2000&q=80')`,
          }}
        />
      </AnimatePresence>
      <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-[#050505]"></div>

      <div className="max-w-6xl mx-auto px-6 relative z-10 text-center">
        <div className="w-12 md:w-16 h-1 bg-red-600 mx-auto mb-8 md:mb-10"></div>
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, rotateX: 45, y: 50 }}
            animate={{ opacity: 1, rotateX: 0, y: 0 }}
            exit={{ opacity: 0, rotateX: -45, y: -50 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="transform-gpu"
          >
            <p className="text-2xl md:text-5xl lg:text-7xl font-serif italic text-white leading-tight drop-shadow-2xl mb-6 md:mb-8 px-4">
              &quot;{reviews[current].text}&quot;
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 text-xs md:text-sm font-bold tracking-[0.2em] md:tracking-[0.3em] uppercase text-gray-400">
              <span className="text-red-500">{reviews[current].author}</span>
              <span className="hidden sm:inline">//</span>
              <div className="flex text-white">VIP SYNDICATE</div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};
