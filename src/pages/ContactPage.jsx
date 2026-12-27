import { motion } from 'framer-motion';

export default function ContactPage() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-white pt-10 pb-12 sm:pt-14 sm:pb-16"
    >
      <div className="mx-auto max-w-[1920px] px-5 sm:px-9">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f5f5f5] px-4 py-1.5 text-xs font-medium text-[#000000]/80">
              <span>♦</span>
              <span>Contact us</span>
              <span>♦</span>
            </span>
            <h1 className="mt-4 text-4xl font-light leading-[1.12] tracking-[-0.02em] text-[#000000] sm:text-5xl">
              Let’s Build Something
              <br />
              Great Together
            </h1>
          </div>

          <p className="max-w-xs text-xs font-light leading-relaxed text-[#000000]/75 sm:text-sm">
            Ready to elevate your brand with standout marketing, content, or
            design? Reach out and let&apos;s build something great together.
          </p>
        </div>
      </div>
    </motion.section>
  );
}
