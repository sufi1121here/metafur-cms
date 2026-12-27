import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { useContent } from '../context/ContentContext';

export default function ServiceDetailPage({ serviceId: propServiceId }) {
  const { serviceId: paramServiceId } = useParams();
  const activeId = propServiceId || paramServiceId;
  const { content } = useContent();
  const service =
    content.services.find((s) => s.id === activeId) || content.services[0];

  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-white py-12 sm:py-20"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
        <Link
          to="/services"
          className="inline-flex items-center gap-2 rounded-full border border-black/15 px-4 py-1.5 text-xs font-semibold text-[#000000] transition-colors hover:bg-[#f5f5f5]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Services</span>
        </Link>

        <div className="mt-8 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="inline-block rounded-full bg-[#4dff00]/20 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-[#000000]">
              {service.tag}
            </span>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight text-[#000000] sm:text-6xl">
              {service.title}
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-[#000000]/75">
              {service.description}
            </p>
            <p className="mt-3 text-base leading-relaxed text-[#000000]/65">
              {service.overview}
            </p>

            <div className="mt-8 space-y-3">
              {service.deliverables.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 rounded-2xl bg-[#f5f5f5] px-4 py-3 text-sm font-medium text-[#000000]"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#4dff00]" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#4dff00] px-7 py-3.5 text-sm font-semibold text-[#000000] transition-transform hover:scale-[1.02]"
              >
                <span>Book a {service.title} Call</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl bg-[#000000] shadow-xl">
              <img
                src={service.image}
                alt={service.title}
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
