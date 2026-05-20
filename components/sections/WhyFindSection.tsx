


import Image from "next/image";

export const WhyFindSection = () => (
  <section
    aria-labelledby="why-apex-heading"
    className="py-24 md:py-32 bg-[#050505] text-white px-6 relative z-40 border-t border-white/5"
  >
    <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
      <div className="reveal-up text-center md:text-left">
        <h2 id="why-apex-heading" className="text-4xl md:text-5xl font-bold tracking-tight mb-6 md:mb-8">
          Why APEX
        </h2>
        <p className="text-lg sm:text-xl md:text-2xl text-gray-400 leading-relaxed max-w-lg mx-auto md:mx-0">
          Your drive is changing. Don't just rent a car — command a masterpiece.
          <span className="font-serif italic text-white highlight-draw inline-block md:inline">
            We hand you the keys to the world's most exhilarating machines.
          </span>
        </p>
      </div>
      <div
        className="relative w-full h-[300px] sm:h-[400px] md:h-[500px] rounded-lg curtain-container reveal-up border border-white/10 mt-8 md:mt-0 overflow-hidden"
        style={{ transitionDelay: "0.1s" }}
      >
        <Image
          src="https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&w=800&q=80"
          alt="Supercar Speeding"
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="w-full h-full object-cover transform scale-105 transition-transform duration-1000 ease-out opacity-80"
        />
      </div>
    </div>
  </section>
);