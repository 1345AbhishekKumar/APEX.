'use client'

import Image from "next/image";
import { useEffect, useRef } from "react";
import { MagneticButton } from "../ui/button";

export const HeroSection = () => {
  const bgRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (bgRef.current && window.scrollY < window.innerHeight) {
        bgRef.current.style.transform = `translate3d(0, ${window.scrollY * 0.15}px, 0)`;
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true }); // Optimized: added passive event listener
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      id="hero"
      aria-label="Introduction"
      className="relative w-full h-screen min-h-[600px] md:min-h-[800px] flex flex-col justify-end px-0 overflow-hidden bg-[#050505]"
    >
      <div className="absolute inset-0 z-0 overflow-hidden bg-black" aria-hidden="true">
        <div ref={bgRef} className="w-full h-[120%] absolute -top-[10%] left-0">
          <Image
            src="https://images.unsplash.com/photo-1614200187524-dc4b892acf16?auto=format&fit=crop&w=2800&q=80"
            alt=""
            fill
            priority /* Added priority for above-the-fold image */
            sizes="100vw"
            className="w-full h-full object-cover animate-slow-zoom opacity-70"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/40 to-transparent pointer-events-none"></div>
      </div>

      <div className="relative z-20 w-full max-w-full mx-auto mt-auto pt-[40vh] md:pt-[45vh] pb-12 md:pb-20 px-6 md:px-8 lg:px-12 xl:px-16">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-12 md:gap-16 w-full">
          <div
            className="reveal-up w-full md:w-1/2 lg:w-auto flex flex-col"
            style={{ transitionDelay: "0.2s" }}
          >
            <div
              className="flex items-center gap-4 text-white/40 font-mono text-[10px] uppercase tracking-[0.3em] mb-4 md:mb-6"
              aria-hidden="true"
            >
              <span className="w-8 md:w-12 h-px bg-red-600"></span>
              Performance / 001
            </div>

            <h1 className="text-6xl sm:text-7xl lg:text-8xl xl:text-9xl font-black tracking-tighter text-topographic whitespace-nowrap opacity-90 drop-shadow-[0_0_30px_rgba(220,38,38,0.3)] mb-2 md:mb-4">
              VELOCITY
              <span
                style={{ verticalAlign: "0.1em", fontSize: "0.8em", marginLeft: "0.1em" }}
                className="text-red-600/80"
              >
                速
              </span>
            </h1>

            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tighter text-white leading-[1.1] drop-shadow-lg">
              Command the <br />
              <span className="font-serif italic text-red-500 font-light">asphalt.</span>
            </h2>
          </div>

          <div
            className="reveal-up w-full md:w-[45%] lg:w-[40%] xl:w-[30%] flex justify-start md:justify-end mt-4 md:mt-0"
            style={{ transitionDelay: "0.3s" }}
          >
            <div className="pl-4 md:pl-8 border-l border-white/10 relative py-2">
              <div
                className="absolute top-0 -left-[1.5px] w-0.75 h-8 bg-red-600 hidden md:block shadow-[0_0_10px_rgba(220,38,38,0.8)]"
                aria-hidden="true"
              ></div>
              <p className="text-white/60 text-sm md:text-base leading-relaxed mb-6 md:mb-10 font-light mix-blend-normal drop-shadow-md">
                Experience the pinnacle of automotive engineering—unleashed, untamed, and exclusively yours.{" "}
                <strong className="text-white font-semibold">Pure adrenaline guaranteed.</strong>
              </p>

              <MagneticButton
                href="#fleet"
                aria-label="Explore our luxury fleet"
                className="group inline-flex items-center gap-4 sm:gap-6 bg-white/5 backdrop-blur-md border border-white/10 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full text-[10px] sm:text-[11px] font-bold tracking-[0.2em] uppercase hover:bg-white hover:text-black transition-all duration-700 pointer-events-auto shadow-[0_0_30px_rgba(0,0,0,0.5)]"
              >
                <span>Explore Fleet</span>
                <div
                  aria-hidden="true"
                  className="relative flex items-center justify-center w-6 h-6 sm:w-8 sm:h-8 rounded-full border border-white/30 group-hover:border-black/30 group-hover:bg-red-600 group-hover:text-white transition-all duration-700"
                >
                  <svg
                    className="w-3 h-3 transform group-hover:translate-x-0.5 transition-transform duration-500"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                  </svg>
                </div>
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};