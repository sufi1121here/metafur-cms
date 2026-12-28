import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, X, CheckCircle2 } from 'lucide-react';
import { useContent } from '../context/ContentContext';

function CaseStudyCard({ project, onSelect }) {
  return (
    <div
      onClick={() => onSelect(project)}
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
          <h3 className="mt-2 text-xl font-medium tracking-tight text-[#000000] transition-colors duration-300 group-hover:text-white sm:text-2xl">
            {project.title}
          </h3>
        </div>

        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#4dff00] text-[#000000] transition-transform duration-300 group-hover:rotate-45">
          <ArrowUpRight className="h-4 w-4 stroke-[2.2]" />
        </span>
      </div>
    </div>
  );
}

export default function CaseStudies() {
  const { content } = useContent();
  const [selected, setSelected] = useState(null);
  const [voltic, nioracares, shilee, ten15, ...rest] = content.caseStudies;

  return (
    <section id="projects" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-[1920px] px-5 sm:px-9">
        {/* Staggered 2-Column Masonry Layout */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-2">
          {/* Left Column: Heading + Voltic + Shilee Wellness */}
          <div className="space-y-8">
            <div className="pb-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f5f5f5] px-4 py-1.5 text-xs font-medium text-[#000000]/80">
                <span>♦</span>
                <span>Case Studies</span>
                <span>♦</span>
              </span>
              <h2 className="mt-4 text-3xl font-light tracking-[-0.02em] text-[#000000] sm:text-5xl">
                Experience Matters
              </h2>
            </div>

            {voltic && <CaseStudyCard project={voltic} onSelect={setSelected} />}
            {shilee && <CaseStudyCard project={shilee} onSelect={setSelected} />}
          </div>

          {/* Right Column: Nioracares + Ten15 + Quote & View More */}
          <div className="space-y-8">
            {nioracares && (
              <CaseStudyCard project={nioracares} onSelect={setSelected} />
            )}
            {ten15 && <CaseStudyCard project={ten15} onSelect={setSelected} />}

            <div className="pt-2">
              <p className="max-w-md text-base font-light leading-relaxed text-[#000000]/80 sm:text-lg">
                Growth is not an accident. It is the result of great strategic
                planning plus disciplined execution.
              </p>
              <Link
                to="/projects"
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#4dff00] px-7 py-2.5 text-sm font-medium text-[#000000] transition-all duration-200 hover:bg-[#42db00]"
              >
                <span>View More</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Case Study Detail Modal */}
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
    </section>
  );
}
