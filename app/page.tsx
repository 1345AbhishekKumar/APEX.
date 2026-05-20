"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { motion, useScroll } from "framer-motion";
import { Navbar } from "@/components/sections/Navbar";
import { HeroSection } from "@/components/sections/HeroSection";
import { VelocityTextTunnel } from "@/components/sections/VelocityTextTunnel";
import { MagicCursor } from "@/components/ui/MagicCursor";
import { useGlobalReveal } from "@/hooks/useGlobalReveal";

// Dynamically import below-the-fold sections for code splitting and lazy loading
const V12IgnitionSequence = dynamic(() => import("@/components/sections/V12IgnitionSequence").then(mod => mod.V12IgnitionSequence));
const DeconstructedArchitecture = dynamic(() => import("@/components/sections/DeconstructedArchitecture").then(mod => mod.DeconstructedArchitecture));
const WhyFindSection = dynamic(() => import("@/components/sections/WhyFindSection").then(mod => mod.WhyFindSection));
const TheVaultSection = dynamic(() => import("@/components/sections/TheVaultSection").then(mod => mod.TheVaultSection));
const AerodynamicDragSection = dynamic(() => import("@/components/sections/AerodynamicDragSection").then(mod => mod.AerodynamicDragSection));
const AcousticSignature = dynamic(() => import("@/components/sections/AcousticSignature").then(mod => mod.AcousticSignature));
const ArrowAccordionSection = dynamic(() => import("@/components/sections/ArrowAccordionSection").then(mod => mod.ArrowAccordionSection));
const ChassisHologram = dynamic(() => import("@/components/sections/ChassisHologram").then(mod => mod.ChassisHologram));
const HorizontalPortfolioSection = dynamic(() => import("@/components/sections/HorizontalPortfolioSection").then(mod => mod.HorizontalPortfolioSection));
const ServicesAccordionSection = dynamic(() => import("@/components/sections/ServicesAccordionSection").then(mod => mod.ServicesAccordionSection));
const TelemetryScanSection = dynamic(() => import("@/components/sections/TelemetryScanSection").then(mod => mod.TelemetryScanSection));
const ZenithWarpTunnel = dynamic(() => import("@/components/sections/ZenithWarpTunnel").then(mod => mod.ZenithWarpTunnel));
const TestimonialsSection = dynamic(() => import("@/components/sections/TestimonialsSection").then(mod => mod.TestimonialsSection));
const BlogSection = dynamic(() => import("@/components/sections/BlogSection").then(mod => mod.BlogSection));
const ImpactSection = dynamic(() => import("@/components/sections/ImpactSection").then(mod => mod.ImpactSection));
const OutroSection = dynamic(() => import("@/components/sections/OutroSection").then(mod => mod.OutroSection));
const Footer = dynamic(() => import("@/components/sections/Footer").then(mod => mod.Footer));

export default function App() {
  const { scrollYProgress } = useScroll();
  useGlobalReveal();

  return (
    <div className="relative antialiased selection:bg-red-600 selection:text-white scroll-smooth font-sans text-white bg-[#050505] overflow-x-clip cursor-none">
      {/* Optimized: Removed dead customCSS code comment */}
      <MagicCursor />

      <motion.div
        aria-hidden="true"
        className="fixed top-0 left-0 h-0.75 bg-red-600 shadow-[0_0_10px_red] z-100 origin-left"
        style={{ scaleX: scrollYProgress }}
      />

      <Link
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-9999 focus:bg-red-600 focus:text-white focus:px-4 focus:py-2 focus:rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
      >
        Skip to main content
      </Link>

      <Navbar />
      <main id="main-content" className="relative">
        <HeroSection />
        <VelocityTextTunnel />

        {/* BRAND NEW SECTION 1 */}
        <V12IgnitionSequence />

        <DeconstructedArchitecture />
        <WhyFindSection />
        <TheVaultSection />

        {/* BRAND NEW SECTION 2 */}
        <AerodynamicDragSection />

        <AcousticSignature />
        <ArrowAccordionSection />
        <ChassisHologram />
        <HorizontalPortfolioSection />
        <ServicesAccordionSection />
        <TelemetryScanSection />

        {/* BRAND NEW SECTION 3 */}
        <ZenithWarpTunnel />

        <TestimonialsSection />
        <BlogSection />
        <ImpactSection />
        <OutroSection />
      </main>
      <Footer />
    </div>
  );
}

