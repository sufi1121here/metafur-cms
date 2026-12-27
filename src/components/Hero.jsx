import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { CLIENT_AVATARS } from '../data/siteData';
import { useContent } from '../context/ContentContext';

const ROTATING_WORDS = ['Strategy.', 'Creativity.', 'Results.'];

function AnimatedCounter({ target, suffix, formatComma }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 1200;
    const stepTime = 20;
    const totalSteps = duration / stepTime;
    const increment = target / totalSteps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [target]);

  const formatted = formatComma ? count.toLocaleString() : count;
  return (
    <span>
      {formatted}
      {suffix}
    </span>
  );
}

export default function Hero() {
  const { content } = useContent();
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % ROTATING_WORDS.length);
    }, 2600);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-white pt-10 pb-8 sm:pt-14 sm:pb-12"
    >
      <div className="mx-auto max-w-[1920px] px-5 sm:px-9">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* LEFT COLUMN */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-between py-2 lg:col-span-6"
          >
            <div>
              <h1 className="text-[42px] font-light leading-[1.1] tracking-[-0.03em] text-[#000000] sm:text-[56px] xl:text-[64px]">
                The Digital Marketing Agency Obsessed With{' '}
                <span className="relative inline-block min-w-[220px] font-light">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={ROTATING_WORDS[wordIndex]}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="inline-flex font-light text-[#000000]"
                    >
                      {ROTATING_WORDS[wordIndex].split('').map((char, i) => (
                        <motion.span
                          key={`${ROTATING_WORDS[wordIndex]}-${i}`}
                          initial={{ opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            duration: 0.25,
                            delay: i * 0.03,
                            ease: 'easeOut',
                          }}
                          className="inline-block"
                        >
                          {char}
                        </motion.span>
                      ))}
                    </motion.span>
                  </AnimatePresence>
                </span>
              </h1>

              <p className="mt-5 max-w-lg text-[16px] font-light leading-relaxed text-[#000000]/75 sm:text-[18px]">
                We turn marketing budgets into predictable revenue streams for
                businesses tired of guesswork and empty promises.
              </p>

              {/* Overlapping Avatars + Contact us Pill */}
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <div className="flex -space-x-3">
                  {CLIENT_AVATARS.map((src, idx) => (
                    <img
                      key={idx}
                      src={src}
                      alt={`Client ${idx + 1}`}
                      className="h-12 w-12 rounded-full border-2 border-[#4dff00] object-cover shadow-xs sm:h-13 sm:w-13"
                    />
                  ))}
                </div>
                <Link
                  to="/contact"
                  className="rounded-full border border-[#000000]/70 bg-white px-8 py-3 text-[15px] font-normal text-[#000000] transition-all duration-200 hover:border-[#4dff00] hover:bg-[#4dff00]"
                >
                  Contact us
                </Link>
              </div>

              <p className="mt-6 text-[15px] font-normal text-[#000000]/80">
                Trusted by 80+ Brands Globally
              </p>
            </div>

            {/* Stats Container (Light Gray Rounded Box, Green Light-Weight Numbers) */}
            <div className="mt-8 grid grid-cols-3 gap-4 rounded-2xl bg-[#f5f5f5] p-7 sm:p-8">
              {content.heroStats.map((stat) => (
                <div key={stat.label}>
                  <div className="text-[30px] font-light tracking-tight text-[#4dff00] sm:text-[42px]">
                    <AnimatedCounter
                      target={stat.value}
                      suffix={stat.suffix}
                      formatComma={stat.formatComma}
                    />
                  </div>
                  <div className="mt-1 text-xs font-normal text-[#000000]/70 sm:text-sm">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* RIGHT COLUMN: Animated Ad Creatives & Reels Video Showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="relative h-[500px] overflow-hidden rounded-3xl bg-[#000000] shadow-sm sm:h-[620px] lg:col-span-6 lg:h-[calc(100vh-115px)] lg:min-h-[600px]"
          >
            <video
              autoPlay
              loop
              muted
              playsInline
              poster="https://framerusercontent.com/images/CbXqxqicwk9SP7PXWpIyBByMTYw.png"
              className="h-full w-full object-cover"
            >
              <source
                src="https://framerusercontent.com/assets/AoShViIBUW0ZFbxEW80X3v5Ymk.webm"
                type="video/webm"
              />
            </video>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
