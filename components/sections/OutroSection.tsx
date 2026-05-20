'use client';
import Image from "next/image";
import { useEffect, useRef } from "react";
import { MagneticButton } from "../ui/button";


export const OutroSection = () => {
  const outroRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!outroRef.current) return;
      const rect = outroRef.current.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        outroRef.current.style.transform = `translateY(${(rect.top - window.innerHeight) * 0.15}px)`;
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true }); // Optimized: using passive event for scroll listener
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      id="contact"
      aria-label="Book your ride"
      className="relative py-32 md:py-48 flex items-center justify-center text-center overflow-hidden bg-[#050505]"
    >
      <div className="absolute inset-0 z-0" aria-hidden="true">
        <div
          ref={outroRef}
          className="relative w-full h-[130%]"
          style={{ transform: "translateY(0)" }}
        >
          <Image
            src="https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&q=80"
            alt=""
            fill
            sizes="100vw"
            className="object-cover opacity-30"
          />
        </div>
      </div>
      <div className="relative z-10 px-4 reveal-up text-white">
        <span className="text-xs font-bold uppercase tracking-[0.3em] text-red-500 mb-6 block">Ready?</span>
        <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter mb-8 md:mb-12">
          Ignite.
          <br />
          <span
            className="font-serif italic text-gray-300 font-light highlight-draw"
            style={{
              backgroundImage: "linear-gradient(120deg, rgba(220,38,38,0.3) 0%, rgba(220,38,38,0.3) 100%)",
            }}
          >
            Your hypercar awaits.
          </span>
        </h2>
        <MagneticButton
          href="#"
          aria-label="Book Your Ride Now"
          className="inline-flex items-center gap-4 bg-white text-[#111111] px-6 md:px-8 py-3 md:py-4 rounded-full text-xs md:text-sm font-bold tracking-widest uppercase hover:bg-red-600 hover:text-white transition-colors btn-hover-arrow"
        >
          Book Your Ride
          <svg
            aria-hidden="true"
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
          </svg>
        </MagneticButton>
      </div>
    </section>
  );
};
