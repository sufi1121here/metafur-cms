import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, MapPin, Briefcase } from 'lucide-react';
import { CAREER_ROLES } from '../data/siteData';

export default function CareerPage() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-white py-14 sm:py-20"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
        <div className="max-w-3xl">
          <span className="inline-block rounded-full bg-[#4dff00]/20 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-[#000000]">
            Careers at Devnest
          </span>
          <h1 className="mt-4 text-4xl font-light tracking-tight text-[#000000] sm:text-6xl">
            Join a Team Obsessed With Creative &amp; Revenue Impact.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#000000]/70 sm:text-lg">
            We work across New York, Belfast, Dubai, and Karachi — partnering
            with fast-growing D2C and global brands.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2">
          {CAREER_ROLES.map((role) => (
            <div
              key={role.title}
              className="group flex flex-col justify-between rounded-3xl border border-black/10 bg-[#f5f5f5] p-6 transition-all duration-300 hover:border-[#4dff00] hover:bg-white hover:shadow-md sm:p-8"
            >
              <div>
                <span className="inline-block rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#000000]/75 group-hover:bg-[#4dff00]/20">
                  {role.department}
                </span>
                <h2 className="mt-4 text-2xl font-semibold text-[#000000]">
                  {role.title}
                </h2>
                <div className="mt-3 flex flex-wrap gap-4 text-xs font-medium text-[#000000]/65">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-[#4dff00]" />
                    {role.location}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Briefcase className="h-3.5 w-3.5 text-[#4dff00]" />
                    {role.type}
                  </span>
                </div>
              </div>

              <div className="mt-6">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-[#000000] px-5 py-2.5 text-xs font-semibold text-white transition-colors group-hover:bg-[#4dff00] group-hover:text-[#000000]"
                >
                  <span>Apply Now</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
