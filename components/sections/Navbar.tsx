'use client'

import Link from "next/link";
import { useEffect, useRef } from "react";


export const Navbar = () => {
  const navRef = useRef<HTMLElement | null>(null);
  const logoRef = useRef<HTMLAnchorElement | null>(null);
  const ctaRef = useRef<HTMLAnchorElement | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const navbar = navRef.current;
      if (!navbar) return;

      if (scrollY > 50) {
        navbar.classList.add("bg-[#050505]/95", "backdrop-blur-md", "border-white/10");
        navbar.classList.remove("bg-transparent", "border-transparent");

        if (ctaRef.current) {
          ctaRef.current.classList.add("border-white", "text-black", "bg-white");
          ctaRef.current.classList.remove("border-white/40", "text-white", "bg-transparent");
          ctaRef.current.classList.replace("hover:bg-white", "hover:bg-transparent");
          ctaRef.current.classList.replace("hover:text-black", "hover:text-white");
        }
      } else {
        navbar.classList.remove("bg-[#050505]/95", "backdrop-blur-md", "border-white/10");
        navbar.classList.add("bg-transparent", "border-transparent");

        if (ctaRef.current) {
          ctaRef.current.classList.add("border-white/40", "text-white", "bg-transparent");
          ctaRef.current.classList.remove("border-white", "text-black", "bg-white");
          ctaRef.current.classList.replace("hover:bg-transparent", "hover:bg-white");
          ctaRef.current.classList.replace("hover:text-white", "hover:text-black");
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true }); // Optimized: added passive event listener
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      ref={navRef}
      role="banner"
      className="fixed top-0 left-0 w-full z-50 transition-all duration-500 py-6 text-white border-b border-transparent"
      id="navbar"
    >
      <div className="max-w-[90rem] mx-auto px-6 md:px-12 flex items-center justify-between">
        <Link
          ref={logoRef}
          href="#"
          aria-label="APEX Home"
          className="hover-trigger text-white flex-1 flex items-center nav-logo transition-colors tracking-[0.3em] font-black text-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 rounded"
        >
          APEX
          <span aria-hidden="true" className="text-red-600">
            .
          </span>
        </Link>
        <nav
          aria-label="Main Navigation"
          className="hidden md:flex flex-1 justify-center items-center gap-8 text-[11px] font-semibold tracking-[0.15em] uppercase text-white/80"
        >
          <Link
            href="#fleet"
            className="nav-link hover-trigger text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 rounded px-1"
          >
            Fleet
          </Link>
          <Link
            href="#experience"
            className="nav-link hover-trigger text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 rounded px-1"
          >
            Experience
          </Link>
          <Link
            href="#members"
            className="nav-link hover-trigger text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 rounded px-1"
          >
            Members
          </Link>
          <Link
            href="#specs"
            className="nav-link hover-trigger text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 rounded px-1"
          >
            Specs
          </Link>
          <Link
            href="#contact"
            className="nav-link hover-trigger text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 rounded px-1"
          >
            Contact
          </Link>
        </nav>
        <div className="flex flex-1 items-center justify-end">
          <Link
            ref={ctaRef}
            href="#contact"
            className="hover-trigger hidden md:flex border border-white/40 hover:bg-white hover:text-black transition-all duration-300 px-6 py-2.5 rounded-full text-[11px] font-bold tracking-widest uppercase nav-cta focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
          >
            Ignite Engine
          </Link>
          <button
            aria-label="Toggle navigation menu"
            aria-expanded="false"
            className="md:hidden flex flex-col gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 hover-trigger w-8 items-end nav-hamburger rounded p-1"
          >
            <span aria-hidden="true" className="block w-full h-[1.5px] bg-white transition-colors"></span>
            <span aria-hidden="true" className="block w-2/3 h-[1.5px] bg-white transition-colors"></span>
          </button>
        </div>
      </div>
    </header>
  );
};
