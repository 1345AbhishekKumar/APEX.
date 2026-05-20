import Link from "next/link";
import { ScrambleText } from "../ui/text";


export const Footer = () => (
  <footer
    aria-label="Site Footer"
    className="bg-[#050505] text-white pt-20 md:pt-24 pb-8 md:pb-12 px-6 overflow-hidden border-t border-white/10"
  >
    <div className="max-w-[90rem] mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16 mb-16 md:mb-24">
        <div className="md:col-span-5 text-center md:text-left">
          <h3 className="text-2xl md:text-3xl font-serif italic mb-6 md:mb-8 text-gray-300">
            Join the apex registry.
          </h3>
          <form className="flex border-b border-white/20 pb-3 focus-within:border-white transition-colors group max-w-sm mx-auto md:mx-0">
            <label htmlFor="email-subscribe" className="sr-only">
              Email Address
            </label>
            <input
              id="email-subscribe"
              type="email"
              placeholder="Email Address"
              className="bg-transparent w-full text-white placeholder-gray-600 outline-none text-sm tracking-wide"
              required
            />
            <button
              type="submit"
              aria-label="Subscribe to newsletter"
              className="hover-trigger p-1 group-hover:translate-x-2 transition-transform text-red-500 group-hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 rounded"
            >
              <svg
                aria-hidden="true"
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
              </svg>
            </button>
          </form>
        </div>

        <div className="md:col-span-7 flex flex-col sm:flex-row gap-12 sm:gap-16 justify-between md:justify-end text-sm text-center sm:text-left">
          <div>
            <h3
              className="text-gray-600 mb-6 uppercase tracking-widest text-[10px] md:text-xs font-bold"
              id="footer-menu-heading"
            >
              Menu
            </h3>
            <nav aria-labelledby="footer-menu-heading" className="flex flex-col gap-4 text-gray-400">
              <Link
                href="#fleet"
                className="hover-trigger nav-link inline-block self-center sm:self-start hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 rounded"
              >
                Fleet
              </Link>
              <Link
                href="#experience"
                className="hover-trigger nav-link inline-block self-center sm:self-start hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 rounded"
              >
                Experience
              </Link>
              <Link
                href="#blog"
                className="hover-trigger nav-link inline-block self-center sm:self-start hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 rounded"
              >
                The Paddock
              </Link>
              <Link
                href="#contact"
                className="hover-trigger nav-link inline-block self-center sm:self-start hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 rounded"
              >
                Contact
              </Link>
            </nav>
          </div>
          <div>
            <h3
              className="text-gray-600 mb-6 uppercase tracking-widest text-[10px] md:text-xs font-bold"
              id="footer-social-heading"
            >
              Social
            </h3>
            <nav aria-labelledby="footer-social-heading" className="flex flex-col gap-4 text-gray-400">
              <Link
                href="#"
                aria-label="Instagram"
                className="hover-trigger nav-link inline-block self-center sm:self-start hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 rounded"
              >
                Instagram
              </Link>
              <Link
                href="#"
                aria-label="LinkedIn"
                className="hover-trigger nav-link inline-block self-center sm:self-start hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 rounded"
              >
                LinkedIn
              </Link>
              <Link
                href="#"
                aria-label="Twitter"
                className="hover-trigger nav-link inline-block self-center sm:self-start hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 rounded"
              >
                Twitter
              </Link>
              <Link
                href="#"
                aria-label="YouTube"
                className="hover-trigger nav-link inline-block self-center sm:self-start hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 rounded"
              >
                YouTube
              </Link>
            </nav>
          </div>
          <address className="not-italic">
            <h3 className="text-gray-600 mb-6 uppercase tracking-widest text-[10px] md:text-xs font-bold">
              Garage
            </h3>
            <p className="text-gray-400 leading-loose">
              5 W 37th St, Fl 12
              <br />
              New York, NY 10018
              <br />
              <Link
                href="tel:+12129949965"
                className="hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 rounded"
              >
                +1 212 994 9965
              </Link>
            </p>
          </address>
        </div>
      </div>

      <div className="border-t border-white/10 pt-8 md:pt-12 flex flex-col md:flex-row justify-between items-center md:items-end gap-6 md:gap-8">
        <div className="mask-wrapper" aria-hidden="true">
          <div className="reveal-up text-[15vw] md:text-[15vw] font-black tracking-tighter leading-none pr-4 text-white">
            APEX<span className="text-red-600">.</span>
          </div>
        </div>

        <div className="flex flex-col items-center md:items-end gap-4 text-[10px] md:text-xs text-gray-500 uppercase tracking-widest font-bold">
          <div className="flex flex-wrap justify-center gap-4 md:gap-6">
            <ScrambleText
              text="Terms"
              href="#"
              className="hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 rounded"
              as="a"
            />
            <ScrambleText
              text="Privacy"
              href="#"
              className="hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 rounded"
              as="a"
            />
            <ScrambleText
              text="Insurance"
              href="#"
              className="hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 rounded"
              as="a"
            />
          </div>
          <div>&copy; 2026 APEX LUXURY RENTALS</div>
        </div>
      </div>
    </div>
  </footer>
);