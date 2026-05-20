'use client'

import Link from "next/link";
import { useEffect, useRef } from "react";

export const HorizontalPortfolioSection = () => {
  const hWrapper = useRef<HTMLElement | null>(null);
  const hTrack = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let hCurrentX = 0;
    let hTargetX = 0;
    let rafId = 0;

    const handleScroll = () => {
      if (!hWrapper.current || !hTrack.current) return;
      const rect = hWrapper.current.getBoundingClientRect();
      const scrollProgress = -rect.top / (rect.height - window.innerHeight);
      const maxScroll = Math.max(
        0,
        hTrack.current.scrollWidth - window.innerWidth + (window.innerWidth > 768 ? 100 : 40),
      );
      hTargetX = Math.max(0, Math.min(1, scrollProgress)) * maxScroll;
    };

    const renderLoop = () => {
      if (hTrack.current) {
        hCurrentX += (hTargetX - hCurrentX) * 0.08;
        hTrack.current.style.transform = `translateX(-${hCurrentX}px)`;
      }
      rafId = requestAnimationFrame(renderLoop);
    };

    window.addEventListener("scroll", handleScroll, { passive: true }); // Optimized: using passive event for scroll
    rafId = requestAnimationFrame(renderLoop);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section ref={hWrapper} id="fleet" className="h-[300vh] relative bg-[#111111] border-y border-white/10">
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-center">
        <div className="px-6 md:px-24 mb-8 md:mb-12 absolute top-16 md:top-20 left-0 reveal-up">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-white">
            The Apex <br />
            <span className="font-serif italic text-gray-500">Fleet</span>
          </h2>
        </div>

        <div
          ref={hTrack}
          id="h-scroll-track"
          className="flex gap-6 md:gap-16 px-6 md:px-24 w-[380vw] md:w-[300vw] lg:w-[250vw] mt-24 md:mt-20 items-center"
        >
          {[
            {
              img: "1583121274602-3e2820c69888",
              num: "01",
              loc: "V12 HYBRID",
              title: "Ferrari SF90 Stradale",
            },
            { img: "1503375819717-31295b9c0e5a", num: "02", loc: "TWIN-TURBO", title: "Porsche 911 Turbo S" },
            {
              img: "1614200187524-dc4b892acf16",
              num: "03",
              loc: "NATURALLY ASPIRATED",
              title: "Lamborghini Aventador",
            },
            { img: "1563720223185-11003d516935", num: "04", loc: "LUXURY", title: "Rolls Royce Cullinan" },
          ].map((item, i) => (
            <div key={i} className="h-scroll-item group border border-white/10">
              <div
                className={`absolute inset-0 bg-cover bg-center transform group-hover:scale-105 transition-transform duration-1000`}
                style={{
                  backgroundImage: `url('https://images.unsplash.com/photo-${item.img}?auto=format&fit=crop&q=80')`,
                }}
              ></div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>
              <div className="absolute bottom-8 md:bottom-10 left-6 md:left-10 text-white pr-6 md:pr-10">
                <p className="font-mono text-[10px] md:text-xs tracking-[0.2em] text-red-500 mb-2">
                  {item.num} / {item.loc}
                </p>
                <h3 className="text-2xl md:text-4xl lg:text-5xl font-serif italic mb-4 leading-tight">
                  {item.title}
                </h3>
                <Link
                  href="#"
                  className="inline-flex items-center text-xs md:text-sm font-bold uppercase tracking-wider hover:text-red-500 transition-colors"
                >
                  View Specs &rarr;
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};