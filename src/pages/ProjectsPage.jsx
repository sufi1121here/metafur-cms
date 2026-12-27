import { motion } from 'framer-motion';
import CaseStudies from '../components/CaseStudies';

export default function ProjectsPage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="bg-white pt-12 pb-2">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
          <span className="inline-block rounded-full bg-[#4dff00]/20 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-[#000000]">
            Our Work
          </span>
          <h1 className="mt-4 max-w-4xl text-4xl font-light tracking-tight text-[#000000] sm:text-6xl">
            Selected Projects &amp; Growth Case Studies.
          </h1>
        </div>
      </div>
      <CaseStudies />
    </motion.div>
  );
}
