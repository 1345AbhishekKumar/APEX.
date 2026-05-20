'use client';
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export const BlogSection = () => {
  const [activeImg, setActiveImg] = useState<string | null>(null);

  const articles = [
    { img: "1492144534655-ae79c964c9d7", date: "2026-03-12", title: "Top 5 Driving Roads in Europe" },
    { img: "1544829099-b9a0c07fad1a", date: "2026-02-28", title: "Aero: Downforce Explained" },
    { img: "1553440569-bcc63803a83d", date: "2026-01-15", title: "The Electric Hypercar Revolution" },
    { img: "1603584173870-7f23fdae1b7a", date: "2026-01-02", title: "V12 vs V8: The Purist Debate" },
  ];

  return (
    <section
      id="blog"
      className="py-24 md:py-48 bg-[#050505] text-white relative border-t border-white/5 transition-colors overflow-hidden"
    >
      <AnimatePresence>
        {activeImg && (
          <motion.div
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 0.3, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0 bg-cover bg-center pointer-events-none filter blur-sm hidden md:block"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-${activeImg}?auto=format&fit=crop&w=2000&q=80')`,
            }}
          />
        )}
      </AnimatePresence>
      <div className="absolute inset-0 bg-linear-to-b from-[#050505] via-[#050505]/80 to-[#050505] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="mb-16 md:mb-20 reveal-up text-center md:text-left">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight">
            The Paddock <br className="hidden md:block" />{" "}
            <span className="font-serif italic text-red-500 font-light">& News</span>
          </h2>
        </div>

        <div className="flex flex-col border-t border-white/10">
          {articles.map((article, i) => (
            <div
              key={i}
              onMouseEnter={() => setActiveImg(article.img)}
              onMouseLeave={() => setActiveImg(null)}
              className="marquee-row group py-6 md:py-12 border-b border-white/10 relative flex flex-col md:flex-row items-start md:items-baseline justify-between hover-trigger cursor-pointer"
            >
              <span className="text-[10px] md:text-xs font-mono uppercase tracking-[0.2em] text-gray-500 group-hover:text-red-500 transition-colors mb-2 md:mb-0 w-32">
                {article.date}
              </span>
              <h3
                className={`text-2xl md:text-5xl lg:text-7xl font-black tracking-tighter uppercase transition-all duration-500 flex-1 ${activeImg && activeImg !== article.img ? "text-white md:text-transparent md:stroke-text-light" : "text-white group-hover:text-red-500 group-hover:translate-x-2 md:group-hover:translate-x-4"}`}
              >
                {article.title}
              </h3>
              <div className="hidden md:block opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform group-hover:-translate-x-4">
                <svg
                  className="w-12 h-12 text-red-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  strokeWidth="1"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};