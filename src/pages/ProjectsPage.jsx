import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, X, CheckCircle2 } from 'lucide-react';
import { useContent } from '../context/ContentContext';

export default function ProjectsPage() {
  const { content } = useContent();
  const [selected, setSelected] = useState(null);

  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-white pt-10 pb-14 sm:pt-14 sm:pb-20"
    >
      <div className="mx-auto max-w-[1920px] px-5 sm:px-9">
        {/* Top Header Row */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f5f5f5] px-4 py-1.5 text-xs font-medium text-[#000000]/80">
              <span>♦</span>
              <span>Branding Projects</span>
              <span>♦</span>
            </span>
            <h1 className="mt-4 max-w-lg text-4xl font-light leading-[1.12] tracking-[-0.02em] text-[#000000] sm:text-5xl">
              {content.settings?.projectsPageTitle ||
                'Work That Speaks for Itself'}
            </h1>
          </div>

          <p className="max-w-xs text-xs font-light leading-relaxed text-[#000000]/75 sm:text-sm">
            {content.settings?.projectsPageSubtitle ||
              "Bold identities. Strategic foundations. Unforgettable brands. Explore our work in shaping how the world sees you, and let's make your brand the next one they remember."}
          </p>
        </div>

        {/* 2-Column Projects Grid (Shared Case Studies + Projects-Only Items) */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {[...content.caseStudies, ...(content.projectsOnly || [])].map((project) => (
            <div
              key={project.id}
              onClick={() => setSelected(project)}
              className="group cursor-pointer overflow-hidden rounded-3xl border border-black/8 bg-[#f5f5f5] p-3 transition-all duration-300 hover:-translate-y-1 hover:border-[#000000] hover:bg-[#000000] hover:shadow-lg"
            >
              <div
                className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl"
                style={{ backgroundColor: project.bgColor }}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover transition-all duration-500 group-hover:scale-105 group-hover:brightness-75"
                  loading="lazy"
                />
                <span className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#4dff00] px-5 py-2 text-xs font-semibold text-[#000000] opacity-0 shadow-md transition-all duration-300 group-hover:opacity-100">
                  View
                </span>
              </div>

              <div className="flex items-end justify-between gap-4 px-2 pt-4 pb-2">
                <div>
                  <span className="inline-block rounded-full border border-black/15 bg-white px-3 py-0.5 text-[11px] font-medium text-[#000000]/75 transition-colors duration-300 group-hover:border-[#4dff00] group-hover:bg-[#4dff00] group-hover:text-[#000000]">
                    {project.category}
                  </span>
                  <h2 className="mt-2 text-xl font-medium tracking-tight text-[#000000] transition-colors duration-300 group-hover:text-white sm:text-2xl">
                    {project.title}
                  </h2>
                </div>

                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#4dff00] text-[#000000] transition-transform duration-300 group-hover:rotate-45">
                  <ArrowUpRight className="h-4 w-4 stroke-[2.2]" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative w-full max-w-2xl overflow-hidden rounded-3xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="relative aspect-[16/9] w-full"
              style={{ backgroundColor: selected.bgColor }}
            >
              <img
                src={selected.image}
                alt={selected.title}
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="absolute top-4 right-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/90 text-[#000000] shadow-md hover:bg-[#4dff00]"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="p-6 sm:p-8">
              <span className="inline-block rounded-full border border-black/15 px-3 py-1 text-xs font-medium text-[#000000]/70">
                {selected.category}
              </span>
              <h3 className="mt-3 text-2xl font-bold text-[#000000] sm:text-3xl">
                {selected.title}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-[#000000]/75">
                {selected.summary}
              </p>
              {selected.results?.length > 0 && (
                <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  {selected.results.map((res) => (
                    <div
                      key={res}
                      className="flex items-center gap-2 rounded-2xl bg-[#f5f5f5] p-3 text-xs font-semibold text-[#000000]"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#4dff00]" />
                      <span>{res}</span>
                    </div>
                  ))}
                </div>
              )}
              <div className="mt-6 flex justify-end gap-3">
                <Link
                  to="/contact"
                  onClick={() => setSelected(null)}
                  className="rounded-full bg-[#4dff00] px-6 py-2.5 text-sm font-semibold text-[#000000] hover:bg-[#42db00]"
                >
                  Start a Similar Project
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </motion.section>
  );
}
