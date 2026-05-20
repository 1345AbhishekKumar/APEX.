import Link from "next/link";

export const ServicesAccordionSection = () => (
  <section id="experience" className="bg-[#111] text-white pt-24 pb-12 border-t border-white/5">
    <div className="max-w-7xl mx-auto px-6 mb-12 md:mb-16 reveal-up">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 md:gap-8">
        <div className="text-xs font-bold uppercase tracking-[0.2em] text-red-500">Categories</div>
        <h2 className="text-4xl md:text-6xl font-bold tracking-tight">
          Choose Your <br />
          <span className="font-serif italic text-gray-500">Weapon</span>
        </h2>
      </div>
    </div>
    <div className="border-t border-white/10 reveal-up services-wrapper" style={{ transitionDelay: "0.1s" }}>
      {["Exotic", "Luxury", "SUV"].map((service, i) => (
        <Link
          key={i}
          href="#"
          className="hover-trigger service-row group block border-b border-white/10 py-8 md:py-12 px-6 bg-transparent relative overflow-hidden"
        >
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-6 md:gap-8 relative z-10 pointer-events-none">
            <div className="md:w-1/2 service-desc">
              <h3 className="text-lg md:text-2xl font-serif italic text-gray-400">
                {service === "Exotic" &&
                  "Mid-engine V8s, screaming V12s. Ferrari, Lamborghini, McLaren. Reserved for the bold."}
                {service === "Luxury" &&
                  "Uncompromising comfort and status. Rolls Royce, Bentley, Maybach. Command the boardroom."}
                {service === "SUV" &&
                  "Power meets utility. Urus, G-Wagon, G63 AMG. Dominate any terrain in absolute luxury."}
              </h3>
            </div>
            <div className="flex items-center gap-4 md:gap-6 mt-4 md:mt-0">
              <span className="service-text text-5xl md:text-8xl font-black uppercase text-gray-600 tracking-tighter transition-colors group-hover:text-white">
                {service}
              </span>
              <svg
                className="w-8 h-8 md:w-12 md:h-12 text-white/50 transform -rotate-45 group-hover:rotate-0 group-hover:text-red-500 transition-all duration-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
              </svg>
            </div>
          </div>
          <div className="absolute inset-0 bg-[#1a1a1a] translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out z-0"></div>
        </Link>
      ))}
    </div>
  </section>
);
