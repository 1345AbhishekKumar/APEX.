export const ArrowAccordionSection = () => (
  <section className="py-20 bg-[#0a0a0a] px-6 overflow-hidden border-t border-white/5">
    <div className="max-w-7xl mx-auto">

      {/* Heading */}
      <div className="mb-10 md:mb-16 reveal-up text-center md:text-left">
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white">
          This isn&apos;t just <br className="hidden md:block" />
          <span className="font-serif italic text-gray-500">
            about getting from A to B.
          </span>
        </h2>
      </div>

      {/* Image Section */}
      <div
        className="arrow-container flex flex-col md:flex-row gap-2 md:gap-4 w-full mb-12 md:mb-16 reveal-up h-[400px] sm:h-[500px] md:h-[450px] lg:h-[500px]"
        style={{ transitionDelay: "0.1s" }}
      >
        <div
          className="arrow-item flex-1 h-full md:clip-arrow-first rounded-xl md:rounded-none hover-trigger"
          style={{
            backgroundImage: `url("https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&q=80")`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />

        <div
          className="arrow-item flex-1 h-full md:clip-arrow-middle rounded-xl md:rounded-none hover-trigger"
          style={{
            backgroundImage: `url("https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&q=80")`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />

        <div
          className="arrow-item flex-1 h-full md:clip-arrow-last rounded-xl md:rounded-none hover-trigger"
          style={{
            backgroundImage: `url("https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&q=80")`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
      </div>

      {/* Bottom Text (your small text — restored) */}
      <div
        className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start reveal-up text-center md:text-left"
        style={{ transitionDelay: "0.2s" }}
      >
        <div className="hidden md:flex md:col-span-5 justify-center">
          <div className="w-5 h-5 bg-red-600 rounded-full mt-1.5 shadow-[0_0_15px_rgba(220,38,38,0.8)]"></div>
        </div>

        <div className="md:col-span-7 text-base sm:text-lg md:text-xl text-gray-400 leading-relaxed pr-0 lg:pr-12">
          <p>
            It&apos;s about adrenaline. Presence. Dominance. You&apos;re not just looking for a ride.
            <span className="font-serif italic text-white highlight-draw">
              {" "}
              You&apos;re looking for an experience. That&apos;s what we deliver.
            </span>
          </p>
        </div>
      </div>

    </div>
  </section>
);