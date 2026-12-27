import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useContent } from '../context/ContentContext';

const SERVICE_PAGE_COPY = {
  marketing:
    'At Devnest, we maximize every marketing rupee. We design performance-driven strategies that convert, whether scaling e-commerce or launching new products.',
  branding:
    "We don't just design logos; we shape identities that build trust and foster growth. Our team creates memorable brands that resonate with audiences.",
  production:
    'In a world of fast-scrolling, you need visuals that capture attention. We produce stunning product shots and polished videos that drive real results.',
  'content-creation':
    'We create scroll-stopping content tailored for each platform. From Reels to memes, we help build and engage your community with every post.',
};

export default function ServicesPage() {
  const { content } = useContent();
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
              <span>Services</span>
              <span>♦</span>
            </span>
            <h1 className="mt-4 max-w-xl text-4xl font-light leading-[1.12] tracking-[-0.02em] text-[#000000] sm:text-5xl">
              {content.settings?.servicesPageTitle ||
                'Creative Solutions That Drive Real Growth'}
            </h1>
          </div>

          <p className="max-w-xs text-xs font-light leading-relaxed text-[#000000]/75 sm:text-sm">
            {content.settings?.servicesPageSubtitle ||
              'From strategy to execution, we offer full-scale services in marketing, content, branding, and production, built to amplify your brand and deliver measurable impact.'}
          </p>
        </div>

        {/* 2x2 Grid of Horizontal Service Cards */}
        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-2">
          {content.services.map((service) => (
            <Link
              key={service.id}
              to={service.route}
              className="group grid grid-cols-1 gap-5 rounded-2xl bg-[#f5f5f5] p-5 transition-all duration-300 hover:bg-[#eceee9] sm:grid-cols-12 sm:p-6"
            >
              {/* Left Text Column */}
              <div className="flex flex-col justify-between sm:col-span-6">
                <h2 className="text-xl font-normal tracking-tight text-[#000000] sm:text-2xl">
                  {service.title}
                </h2>

                <div className="mt-6 border-t border-black/8 pt-4 sm:mt-0">
                  <p className="text-xs font-light leading-relaxed text-[#000000]/75 sm:text-[13px]">
                    {service.pageDescription ||
                      SERVICE_PAGE_COPY[service.id] ||
                      service.description}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-[#000000] transition-transform duration-200 group-hover:translate-x-1">
                    <ArrowRight className="h-3.5 w-3.5" />
                    <span>Know More</span>
                  </span>
                </div>
              </div>

              {/* Right Image Column */}
              <div className="overflow-hidden rounded-xl bg-black/10 sm:col-span-6">
                <img
                  src={service.image}
                  alt={service.title}
                  className="aspect-[4/3.6] h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
