
'use client';

import { useEffect, useRef } from "react";


export const ImpactSection = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const trailImages = [
      "https://images.unsplash.com/photo-1614200187524-dc4b892acf16?auto=format&fit=crop&q=80&w=400",
      "https://images.unsplash.com/photo-1503375819717-31295b9c0e5a?auto=format&fit=crop&q=80&w=400",
      "https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&q=80&w=400",
      "https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&q=80&w=400",
    ];
    let trailLastX = 0,
      trailLastY = 0;

    const createTrailImage = (x: number, y: number) => {
      const img = document.createElement("img");
      img.src = trailImages[Math.floor(Math.random() * trailImages.length)];
      img.className = "trail-img border border-white/10";

      const parent = container.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      const localX = x - rect.left;
      const localY = y - rect.top;

      img.style.left = `${localX}px`;
      img.style.top = `${localY}px`;
      const rotation = Math.random() * 30 - 15;

      container.appendChild(img);
      img.getBoundingClientRect();

      requestAnimationFrame(() => {
        img.classList.add("active");
        img.style.transform = `translate(-50%, -50%) scale(1) rotate(${rotation}deg)`;
      });

      setTimeout(() => {
        img.style.opacity = "0";
        img.style.transform = `translate(-50%, -50%) scale(0.9) rotate(${rotation}deg)`;
        setTimeout(() => {
          if (container.contains(img)) img.remove();
        }, 400);
      }, 800);
    };

    const handleMouseMove = (e: globalThis.MouseEvent) => {
      const dist = Math.hypot(e.clientX - trailLastX, e.clientY - trailLastY);
      if (dist > 100) {
        trailLastX = e.clientX;
        trailLastY = e.clientY;
        createTrailImage(e.clientX, e.clientY);
      }
    };

    const parent = container.parentElement;
    if (!parent) return;
    parent.addEventListener("mousemove", handleMouseMove, { passive: true }); // Optimized: using passive event
    return () => parent.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section
      id="trail-section"
      className="py-32 md:py-48 bg-[#050505] text-white relative overflow-hidden flex items-center justify-center"
    >
      <div ref={containerRef} className="absolute inset-0 z-10 pointer-events-none overflow-hidden"></div>

      <div className="relative z-20 text-center max-w-5xl mx-auto px-6 pointer-events-none">
        <div className="text-xs font-bold uppercase tracking-[0.3em] text-red-500 mb-8 reveal-up">
          By The Numbers
        </div>
        <div className="flex flex-col md:flex-row justify-center gap-12 md:gap-32">
          <div className="reveal-up" style={{ transitionDelay: "0.1s" }}>
            <div className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter mb-2">
              <span className="counter-val" data-target="5">
                0
              </span>
              M+
            </div>
            <div className="text-xl font-serif italic text-gray-400">Miles Driven</div>
          </div>
          <div className="reveal-up" style={{ transitionDelay: "0.2s" }}>
            <div className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter mb-2">
              <span className="counter-val" data-target="10000">
                0
              </span>
              +
            </div>
            <div className="text-xl font-serif italic text-gray-400">Adrenaline Seekers</div>
          </div>
        </div>
      </div>
      <div className="absolute inset-0 z-0 bg-[url('https://images.unsplash.com/photo-1469285994282-454ceb49e63c?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-[0.07] pointer-events-none mix-blend-screen"></div>
    </section>
  );
};