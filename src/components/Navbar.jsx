import { useState, useEffect } from 'react';
import { NavLink, Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/siteData';
import { useContent } from '../context/ContentContext';

export default function Navbar() {
  const { content } = useContent();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const isNavActive = (linkPath) => {
    if (linkPath === '/') return pathname === '/';
    if (linkPath === '/#about') return false;
    if (
      linkPath === '/services' &&
      ['/marketing', '/branding', '/production', '/content-creation'].includes(
        pathname
      )
    ) {
      return true;
    }
    return pathname.startsWith(linkPath);
  };

  const handleNavClick = (e, linkPath) => {
    if (linkPath === '/#about') {
      e.preventDefault();
      setMobileOpen(false);
      if (pathname === '/') {
        document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
      } else {
        navigate('/#about');
      }
    }
  };

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="sticky top-0 z-50 w-full px-3 pt-3 sm:px-5"
    >
      {/* Live Framer Nav Container: bg rgb(245,245,245), rounded-[40px], px-[30px] py-[10px], max-w-[1920px] */}
      <div
        className={`mx-auto flex max-w-[1920px] items-center justify-between rounded-[40px] bg-[#f5f5f5] px-5 py-2.5 transition-shadow duration-300 sm:px-[30px] sm:py-[12px] ${
          scrolled ? 'shadow-md' : 'shadow-none'
        }`}
      >
        {/* Brand Logo (transparent PNG) */}
        <Link
          to="/"
          aria-label="metafur Logo"
          className="flex shrink-0 items-center outline-none focus:outline-none"
        >
          <img
            src={content.settings?.logoLight || '/logo-dark.png'}
            alt="metafur"
            className="h-9 w-auto object-contain sm:h-11"
          />
        </Link>

        {/* Center Nav Links */}
        <nav className="hidden items-center gap-2 md:flex lg:gap-4">
          {NAV_LINKS.map((link) => {
            const active = isNavActive(link.path);
            return (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={(e) => handleNavClick(e, link.path)}
                className={`relative rounded-[20px] border px-4 py-1.5 text-[15px] font-normal outline-none transition-colors duration-200 focus:outline-none ${
                  active
                    ? 'border-transparent'
                    : 'border-transparent hover:border-[#000000]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="activeNavPill"
                    transition={{
                      type: 'spring',
                      stiffness: 420,
                      damping: 34,
                    }}
                    className="absolute inset-0 rounded-[20px] bg-[#4dff00]"
                  />
                )}
                <span className="relative z-10 text-[#000000]">
                  {link.label}
                </span>
              </NavLink>
            );
          })}
        </nav>

        {/* Right CTA: [ Contact Us ] (1px solid #000000, rounded-[30px]) + #4dff00 circle arrow */}
        <div className="hidden items-center md:flex">
          <Link
            to="/contact"
            className="group inline-flex items-center gap-1.5 outline-none focus:outline-none"
          >
            <span className="rounded-[30px] border border-[#000000] px-5 py-2 text-[14px] font-normal text-[#000000] transition-all duration-200 group-hover:bg-[#000000] group-hover:text-white">
              Contact Us
            </span>
            <span className="flex h-10 w-10 items-center justify-center rounded-[24px] border border-[#4dff00] bg-[#4dff00] text-[#0a0a0a] transition-transform duration-300 group-hover:scale-105">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 256 256"
                className="h-4 w-4 -rotate-[130deg] fill-current transition-transform duration-300 group-hover:-rotate-[90deg]"
              >
                <path d="M205.66,149.66l-72,72a8,8,0,0,1-11.32,0l-72-72a8,8,0,0,1,11.32-11.32L120,196.69V40a8,8,0,0,1,16,0V196.69l58.34-58.35a8,8,0,0,1,11.32,11.32Z" />
              </svg>
            </span>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="inline-flex items-center justify-center rounded-full p-2 text-[#000000] outline-none hover:bg-black/5 md:hidden"
          aria-label="Toggle Menu"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="mx-auto mt-2 max-w-[1920px] rounded-3xl border border-black/10 bg-[#f5f5f5] p-4 shadow-lg md:hidden"
          >
            <div className="flex flex-col gap-1.5">
              {NAV_LINKS.map((link) => {
                const active = isNavActive(link.path);
                return (
                  <NavLink
                    key={link.path}
                    to={link.path}
                    onClick={(e) => handleNavClick(e, link.path)}
                    className={`rounded-[20px] px-4 py-2.5 text-sm font-medium outline-none ${
                      active
                        ? 'bg-[#4dff00] text-[#000000]'
                        : 'text-[#000000]/80 hover:bg-black/5'
                    }`}
                  >
                    {link.label}
                  </NavLink>
                );
              })}
              <Link
                to="/contact"
                className="mt-2 flex items-center justify-center gap-2 rounded-[30px] border border-[#000000] bg-[#4dff00] px-5 py-2.5 text-sm font-medium text-[#000000]"
              >
                <span>Contact Us</span>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
