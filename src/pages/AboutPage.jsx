import { motion } from 'framer-motion';
import About from '../components/About';
import Testimonials from '../components/Testimonials';

export default function AboutPage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="bg-white pt-12 pb-6">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
          <span className="inline-block rounded-full bg-[#4dff00]/20 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-[#000000]">
            About Devnest
          </span>
          <h1 className="mt-4 max-w-4xl text-4xl font-light tracking-tight text-[#000000] sm:text-6xl">
            Data-Obsessed Marketers Building Predictable Revenue.
          </h1>
        </div>
      </div>
      <About />
      <Testimonials />
    </motion.div>
  );
}
