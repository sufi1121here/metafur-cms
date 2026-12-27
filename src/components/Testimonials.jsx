import { Link } from 'react-router-dom';
import { Star, ChevronRight } from 'lucide-react';
import { CLIENT_AVATARS } from '../data/siteData';
import { useContent } from '../context/ContentContext';

function TestimonialCard({ item }) {
  return (
    <article className="flex w-[320px] shrink-0 flex-col justify-between rounded-2xl bg-[#f5f5f5] p-6 sm:w-[360px] sm:p-7">
      <div>
        <div className="mb-4 flex items-center gap-1 text-[#4dff00]">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="h-4 w-4 fill-[#4dff00] text-[#4dff00]" />
          ))}
        </div>
        <h3 className="text-[17px] font-semibold text-[#000000]">
          {item.headline}
        </h3>
        <p className="mt-2.5 text-[14px] font-light leading-relaxed text-[#000000]/80 sm:text-[15px]">
          {item.quote}
        </p>
      </div>

      <div className="mt-8">
        <div className="text-[16px] font-semibold text-[#000000]">
          {item.author}
        </div>
        <div className="mt-0.5 text-xs font-light text-[#000000]/65">
          {item.role}
        </div>
      </div>
    </article>
  );
}

export default function Testimonials() {
  const { content } = useContent();
  const rowOne = [...content.testimonials, ...content.testimonials];
  const rowTwo = [
    ...[...content.testimonials].reverse(),
    ...[...content.testimonials].reverse(),
  ];

  return (
    <section className="overflow-hidden bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-[1920px] px-5 sm:px-9">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f5f5f5] px-4 py-1.5 text-xs font-medium text-[#000000]/80">
          <span>♦</span>
          <span>Customer Stories</span>
          <span>♦</span>
        </span>
        <h2 className="mt-4 max-w-4xl text-3xl font-light leading-[1.15] tracking-[-0.02em] text-[#000000] sm:text-5xl">
          We Have More Success Stories
          <br className="hidden sm:block" /> Than Other Agencies Have Clients
        </h2>
      </div>

      {/* Dual Marquee */}
      <div className="mt-12 space-y-5">
        <div className="marquee-wrapper relative overflow-hidden">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-white to-transparent sm:w-20" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-white to-transparent sm:w-20" />
          <div className="animate-marquee gap-5 px-3">
            {rowOne.map((item, idx) => (
              <TestimonialCard key={`r1-${idx}`} item={item} />
            ))}
          </div>
        </div>
      </div>

      {/* Full-Width Green Bottom Banner (flips dark, expands horizontally & spreads avatars on hover) */}
      <div className="mx-auto mt-10 max-w-[1920px] px-6 sm:px-10">
        <Link
          to="/contact"
          className="group flex items-center justify-between gap-4 rounded-2xl bg-[#4dff00] px-4 py-3 transition-all duration-300 ease-out hover:-mx-2 hover:bg-[#000000] hover:px-6 sm:px-5"
        >
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex -space-x-3.5 transition-all duration-300 group-hover:-space-x-0.5">
              {CLIENT_AVATARS.map((src, idx) => (
                <img
                  key={idx}
                  src={src}
                  alt={`Happy client ${idx + 1}`}
                  className="h-14 w-14 rounded-3xl border-3 border-[#4dff00] object-cover transition-all duration-300 group-hover:border-[#000000]"
                />
              ))}
            </div>
            <span className="text-[15px] font-light text-[#000000] transition-colors duration-300 group-hover:text-white sm:text-[17px]">
              300+ happy clients shared stories
            </span>
          </div>

          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#000000] text-[#4dff00] transition-all duration-300 group-hover:translate-x-1 group-hover:bg-[#4dff00] group-hover:text-[#000000]">
            <ChevronRight className="h-4 w-4 stroke-[2.5]" />
          </span>
        </Link>
      </div>
    </section>
  );
}
