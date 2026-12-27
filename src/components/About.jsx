import { ShieldCheck, Award, Star, TrendingUp } from 'lucide-react';
import { useContent } from '../context/ContentContext';

const STAT_ICONS = [ShieldCheck, Award, Star, TrendingUp];

export default function About() {
  const { content } = useContent();
  return (
    <section id="about" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-[1920px] px-5 sm:px-9">
        {/* Top Heading */}
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f5f5f5] px-4 py-1.5 text-xs font-medium text-[#000000]/80">
          <span>♦</span>
          <span>About Us</span>
          <span>♦</span>
        </span>

        <h2 className="mt-4 max-w-4xl text-3xl font-light tracking-[-0.02em] text-[#000000] sm:text-5xl">
          Performance-Driven Marketing For Growing Businesses
        </h2>

        {/* 2-Column Content: Left Office Photo, Right Copy + 4 Pill Badges */}
        <div className="mt-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl bg-[#000000]">
              <img
                src="https://framerusercontent.com/images/veCsTlGbm765bNzAkxOtJaHe1pU.webp?width=1360&height=905"
                alt="Devnest office"
                className="aspect-[16/10] w-full object-cover"
                loading="lazy"
              />
            </div>
          </div>

          <div className="lg:col-span-6 lg:pl-4">
            <div className="space-y-4 text-base font-light leading-relaxed text-[#000000]/80 sm:text-[17px]">
              <p>
                Devnest was founded with a simple belief: marketing should
                generate real, measurable returns, not just impressions.
              </p>
              <p>
                We&apos;re a team of data-obsessed marketers who combine
                creative thinking with analytical precision to deliver campaigns
                that don&apos;t just look good, but perform exceptionally well.
              </p>
              <p>
                Our approach eliminates guesswork from your marketing, replacing
                it with strategies backed by data and refined through continuous
                testing.
              </p>
            </div>

            {/* 4 Rounded-Full Stat Pills (exact live style) */}
            <div className="mt-8 flex flex-wrap gap-3">
              {content.aboutStats.map((stat, idx) => {
                const Icon = STAT_ICONS[idx % STAT_ICONS.length];
                return (
                  <div
                    key={stat.label}
                    className="inline-flex items-center gap-2.5 rounded-full border border-black/15 bg-white px-4 py-2 text-sm shadow-2xs"
                  >
                    <Icon className="h-4 w-4 shrink-0 fill-[#000000] text-[#000000]" />
                    <span className="font-semibold text-[#000000]">
                      {stat.value}
                    </span>
                    <span className="font-light text-[#000000]/75">
                      {stat.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* 2-Row Partner Brand Logos Marquee (Both rows move left, full-bleed) */}
      </div>
      <div className="mt-20 space-y-3 overflow-hidden">
        <div className="marquee-wrapper relative overflow-hidden">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-white to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-white to-transparent" />
          <div className="animate-marquee gap-3">
            {[...content.brandLogos, ...content.brandLogos].map((src, idx) => (
              <div
                key={`b1-${idx}`}
                className="flex h-34 w-48 shrink-0 items-center justify-center rounded-xl bg-[#f7f7f7] px-6"
              >
                <img
                  src={src}
                  alt={`Brand ${idx + 1}`}
                  className="h-16 w-auto object-contain opacity-90"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="marquee-wrapper relative overflow-hidden">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-white to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-white to-transparent" />
          <div
            className="animate-marquee gap-3 pl-24"
            style={{ animationDuration: '38s' }}
          >
            {[...content.brandLogosRow2, ...content.brandLogosRow2].map((src, idx) => (
              <div
                key={`b2-${idx}`}
                className="flex h-34 w-48 shrink-0 items-center justify-center rounded-xl bg-[#f7f7f7] px-6"
              >
                <img
                  src={src}
                  alt={`Brand ${idx + 1}`}
                  className="h-16 w-auto object-contain opacity-90"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
