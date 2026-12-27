import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useContent } from '../context/ContentContext';

const IMPACT_LINES = [
  'WE CREATE',
  'IMPACTFUL',
  'EXPERIENCES THAT',
  'CONNECT BRANDS',
  'WITH THEIR',
  'CUSTOMERS',
];

export default function Services() {
  const { content } = useContent();
  const containerRef = useRef(null);
  const isDark = useInView(containerRef, { amount: 0.22 });
  const [spot, setSpot] = useState({ x: -300, y: -300, active: false });

  const handleImpactMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setSpot({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  return (
    <section id="services" className="bg-white px-3 pt-16 pb-8 sm:px-6 sm:pt-24">
      <div
        ref={containerRef}
        className={`mx-auto max-w-[1920px] overflow-hidden rounded-[12px] px-5 pt-8 pb-12 transition-colors duration-700 ease-in-out sm:px-10 sm:pt-8 sm:pb-16 ${
          isDark ? 'bg-[#000000] text-white' : 'bg-white text-[#000000]'
        }`}
      >
        {/* Header Row */}
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2
              className={`text-3xl font-light leading-[1.15] tracking-[-0.02em] transition-colors duration-700 sm:text-[44px] ${
                isDark ? 'text-white' : 'text-[#000000]'
              }`}
            >
              Services for Brands That Want Results, Not Just Reports.
            </h2>
          </div>
          <div className="lg:col-span-6 lg:pl-8">
            <p
              className={`max-w-lg text-[15px] font-light leading-relaxed transition-colors duration-700 sm:text-base ${
                isDark ? 'text-white' : 'text-[#000000]/80'
              }`}
            >
              From high-converting ads to scroll-stopping content, we help you
              get seen, remembered, and bought – without wasting time or budget.
            </p>
          </div>
        </div>

        {/* 4-Column Service Cards */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {content.services.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
            >
              <Link
                to={service.route}
                className="group flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-[#0a0a0a] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#4dff00] hover:bg-[#4dff00]"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-xl font-medium tracking-tight text-[#4dff00] transition-colors duration-300 group-hover:text-[#000000]">
                      {service.title}
                    </h3>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#4dff00] text-[#000000] transition-all duration-300 group-hover:rotate-45 group-hover:bg-[#000000] group-hover:text-white">
                      <ArrowUpRight className="h-4 w-4 stroke-[2.2]" />
                    </span>
                  </div>

                  <p className="mt-4 text-sm font-light leading-relaxed text-white/75 transition-colors duration-300 group-hover:text-[#000000]/85">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 overflow-hidden rounded-xl bg-black/40">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="aspect-[16/10] w-full object-cover transition-all duration-500 group-hover:scale-105 group-hover:grayscale group-hover:contrast-125"
                    loading="lazy"
                  />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Bottom Impact Row: Left Spotlight-Reveal Glowing Text, Right Badge + 300+ */}
        <div className="mt-20 grid grid-cols-1 items-end gap-12 pt-4 lg:grid-cols-12">
          {/* Left: Blurred glowing green text with live cursor spotlight reveal */}
          <div
            onMouseMove={handleImpactMove}
            onMouseLeave={() => setSpot((s) => ({ ...s, active: false }))}
            className="relative cursor-default select-none lg:col-span-7"
          >
            {/* Base Blurred Layer */}
            <h3
              aria-hidden="true"
              className="flex flex-col text-4xl font-black uppercase leading-[1.03] tracking-tight text-[#4dff00] blur-[7px] drop-shadow-[0_0_26px_rgba(77,255,0,0.85)] sm:text-6xl xl:text-[72px]"
            >
              {IMPACT_LINES.map((line) => (
                <span key={`blur-${line}`}>{line}</span>
              ))}
            </h3>

            {/* Sharp Revealed Layer Masked Around Cursor */}
            <h3
              style={{
                WebkitMaskImage: spot.active
                  ? `radial-gradient(circle 230px at ${spot.x}px ${spot.y}px, #000 45%, transparent 100%)`
                  : 'radial-gradient(circle 0px at -100px -100px, #000 0%, transparent 100%)',
                maskImage: spot.active
                  ? `radial-gradient(circle 230px at ${spot.x}px ${spot.y}px, #000 45%, transparent 100%)`
                  : 'radial-gradient(circle 0px at -100px -100px, #000 0%, transparent 100%)',
              }}
              className="pointer-events-none absolute inset-0 flex flex-col text-4xl font-black uppercase leading-[1.03] tracking-tight text-[#4dff00] antialiased sm:text-6xl xl:text-[72px]"
            >
              {IMPACT_LINES.map((line) => (
                <span key={`sharp-${line}`}>{line}</span>
              ))}
            </h3>
          </div>

          {/* Right: Rotating Badge + 300+ Projects Completed + Copy */}
          <div className="flex flex-col items-start lg:col-span-5 lg:items-end lg:text-right">
            {/* Rotating Circular "DEVNEST • LET'S GET STARTED •" Badge with sharp 'd' center */}
            <Link
              to="/contact"
              className="group relative flex h-48 w-48 items-center justify-center rounded-full bg-[#4dff00] text-[#000000] transition-transform duration-300 hover:scale-105"
              aria-label="Let's Get Started"
            >
              <svg
                viewBox="0 0 120 120"
                className="animate-spin-slow h-full w-full"
              >
                <defs>
                  <path
                    id="circleBadgePath"
                    d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
                  />
                </defs>
                <text
                  fill="#000000"
                  fontSize="10.5"
                  fontWeight="500"
                  letterSpacing="3.1"
                >
                  <textPath href="#circleBadgePath" startOffset="2%">
                    ✦ METAFUR ✦ LET&apos;S GET STARTED
                  </textPath>
                </text>
              </svg>
              <span className="absolute flex h-12 w-12 items-center justify-center text-[44px] leading-none font-bold tracking-tighter text-[#000000] antialiased transition-transform duration-300 group-hover:scale-110">
                m
              </span>
            </Link>

            <div className="mt-10">
              <div className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
                300 <span className="text-[#4dff00]">+</span>
              </div>
              <div className="mt-1 text-md font-medium text-[#4dff00]">
                Projects Completed
              </div>
            </div>

            <p className="mt-6 max-w-md text-sm font-light leading-relaxed text-white/75 sm:text-base">
              We take pride in our client success stories, where our creative
              strategies and execution have played a vital role in achieving
              their business goals and surpassing expectations.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
