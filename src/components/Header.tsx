import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowRight, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { BrandLogo } from './BrandLogo';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/services', label: 'Services' },
  { to: '/industries', label: 'Industries' },
  { to: '/careers', label: 'Careers' },
  { to: '/leadership', label: 'Leadership' },
  { to: '/contact', label: 'Contact Us' },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const lastScrollY = useRef(0);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 16);

      if (currentY <= 120) {
        setHidden(false);
      } else if (currentY > lastScrollY.current + 6) {
        setHidden(true);
      } else if (currentY < lastScrollY.current - 6) {
        setHidden(false);
      }

      lastScrollY.current = currentY;
    };

    lastScrollY.current = window.scrollY;
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setHidden(false);
    lastScrollY.current = 0;
  }, [location.pathname]);

  const isAdmin = location.pathname === '/admin';
  const useLightHeader = !scrolled && !mobileOpen && !isAdmin;
  const shouldHide = hidden && !mobileOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ease-out ${
        shouldHide ? '-translate-y-full opacity-0 pointer-events-none' : 'translate-y-0 opacity-100'
      }`}
    >
      <div
        className={`transition-all duration-300 ${
          scrolled && !mobileOpen
            ? 'mx-auto mt-3 max-w-7xl px-3 sm:px-5'
            : ''
        }`}
      >
        <div
          className={`flex h-20 items-center justify-between gap-4 transition-all duration-300 ${
            useLightHeader
              ? 'border-b border-white/10 bg-navy-950/30 px-5 backdrop-blur-md sm:px-8 lg:px-10'
              : scrolled && !mobileOpen
                ? 'h-16 rounded-2xl border border-navy-900/10 bg-white px-4 shadow-[0_14px_40px_-14px_rgba(9,26,42,0.28)] sm:px-6'
                : 'border-b border-navy-900/10 bg-white px-5 shadow-[0_6px_28px_-14px_rgba(9,26,42,0.25)] sm:px-8'
          }`}
        >
          <Link to="/" aria-label="SAI STONE HR Consultancy Home" className="shrink-0">
            <BrandLogo variant={useLightHeader ? 'light' : 'dark'} compact={scrolled && !mobileOpen} />
          </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary Navigation">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative px-3.5 py-2 text-sm font-medium transition-colors duration-200 ${
                  useLightHeader
                    ? isActive
                      ? 'text-gold-300'
                      : 'text-white/85 hover:text-white'
                    : isActive
                      ? 'text-navy-900'
                      : 'text-navy-900/70 hover:text-navy-900'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {item.label}
                  {isActive && (
                    <span className="absolute inset-x-3.5 -bottom-0.5 h-0.5 rounded-full bg-gold-500" />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link to="/contact" className="btn-gold hidden !px-5 !py-2.5 text-xs sm:text-sm lg:inline-flex">
            Get a Consultation
            <ArrowRight className="h-4 w-4" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border transition-colors lg:hidden ${
              useLightHeader
                ? 'border-white/25 text-white hover:bg-white/10'
                : 'border-navy-900/15 text-navy-900 hover:bg-navy-50'
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t border-navy-900/10 bg-white lg:hidden"
          >
            <nav className="container-x flex flex-col gap-1 py-4" aria-label="Mobile Navigation">
              {NAV_LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-navy-900 text-white'
                        : 'text-navy-900/80 hover:bg-navy-50 hover:text-navy-900'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <Link to="/contact" className="btn-gold mt-3 w-full justify-center">
                Get a Consultation
                <ArrowRight className="h-4 w-4" />
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
