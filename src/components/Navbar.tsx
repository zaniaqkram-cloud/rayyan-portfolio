import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { RayyanMonogram } from '@/src/components/Brand/rayyan-monogram';
import { CONTACT_INFO, NAV_ITEMS, type NavItemConfig } from '@/src/data/links';

interface NavbarProps {
  onOpenContact?: () => void;
}

function NotchCorner({ side, overCobalt }: { side: 'left' | 'right'; overCobalt: boolean }) {
  // Concave inverted quarter-circle fillet joining the docked top edge to the hanging navbar tab
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      className={`shrink-0 pointer-events-none select-none hidden sm:block ${
        side === 'left' ? '-mr-px' : '-ml-px'
      }`}
    >
      <path
        d={side === 'left' ? 'M0 0 H20 V20 A20 20 0 0 0 0 0 Z' : 'M0 0 H20 A20 20 0 0 0 0 20 V0 Z'}
        fill="#f5f5f5"
      />
      <path
        d={side === 'left' ? 'M0 0.5 A20 20 0 0 1 19.5 20' : 'M0.5 20 A20 20 0 0 1 20 0.5'}
        stroke={overCobalt ? 'rgba(17, 17, 17, 0.08)' : 'rgba(17, 17, 17, 0.12)'}
        strokeWidth="1"
        fill="none"
      />
    </svg>
  );
}

export function Navbar({ onOpenContact: _onOpenContact }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [overCobalt, setOverCobalt] = useState(false);
  const [activeId, setActiveId] = useState<string>('about');
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 36);

      if (location.pathname !== '/') {
        setOverCobalt(false);
        return;
      }

      const probeY = 44;
      const aboutEl = document.getElementById('about');
      const systemsEl = document.getElementById('skills-qa-systems');
      const isInEl = (el: HTMLElement | null) => {
        if (!el) return false;
        const r = el.getBoundingClientRect();
        return r.top <= probeY && r.bottom >= probeY;
      };
      setOverCobalt(isInEl(aboutEl) || isInEl(systemsEl));

      const sectionIds = ['skills-qa-systems', 'how-i-test', 'projects', 'about'];
      const viewportAnchor = window.innerHeight * 0.35;
      let nextActive = 'about';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const r = el.getBoundingClientRect();
          if (r.top <= viewportAnchor) {
            nextActive = id;
            break;
          }
        }
      }
      setActiveId(nextActive);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    handleScroll();
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [location.pathname]);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleLogoClick = () => {
    setMobileOpen(false);
    if (location.pathname === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      navigate('/');
    }
  };

  const handleNavClick = (item: NavItemConfig) => {
    setMobileOpen(false);
    if (item.route) {
      navigate(item.route);
      return;
    }

    if (item.sectionId) {
      if (location.pathname === '/') {
        scrollToSection(item.sectionId);
      } else {
        navigate('/');
        window.setTimeout(() => {
          scrollToSection(item.sectionId!);
        }, 120);
      }
    }
  };

  const isNavItemActive = (item: NavItemConfig): boolean => {
    if (item.route) {
      return location.pathname === item.route;
    }
    return location.pathname === '/' && activeId === item.sectionId;
  };

  return (
    <header className="no-print fixed top-0 left-0 right-0 z-50 flex flex-col items-center pointer-events-none">
      {/* Notched / inverted-corner top navigation bar */}
      <div className="pointer-events-auto flex items-start justify-center w-full max-w-[100vw] px-3 sm:px-0">
        <NotchCorner side="left" overCobalt={overCobalt} />

        <nav
          aria-label="Primary navigation"
          className={`relative flex items-center justify-between gap-4 sm:gap-7 md:gap-9 h-[54px] sm:h-[58px] w-full sm:w-auto bg-[#f5f5f5] border-b border-x border-[#111111]/12 rounded-b-[18px] sm:rounded-b-[20px] px-3 sm:px-5 md:px-6 transition-shadow duration-200 ${
            isScrolled
              ? 'shadow-[0_14px_34px_-18px_rgba(17,17,17,0.32)]'
              : 'shadow-[0_6px_18px_-14px_rgba(17,17,17,0.2)]'
          }`}
        >
          {/* Left slot: RayyanMonogram ONLY (no adjacent wordmark text) */}
          <button
            type="button"
            onClick={handleLogoClick}
            aria-label="Rayyan Rao Home"
            className={`inline-flex items-center justify-center w-9 h-9 rounded-full shrink-0 cursor-pointer transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0022ff] ${
              overCobalt
                ? 'bg-[#0022ff] text-[#f5f5f5] hover:bg-[#111111]'
                : 'bg-[#0022ff]/8 text-[#0022ff] hover:bg-[#0022ff] hover:text-[#f5f5f5]'
            }`}
          >
            <RayyanMonogram className="w-7 h-7 sm:w-8 sm:h-8" />
          </button>

          {/* Center slot: Desktop clean editorial navigation links */}
          <div className="hidden md:flex items-center gap-6 lg:gap-7">
            {NAV_ITEMS.map((item) => {
              const active = isNavItemActive(item);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item)}
                  aria-current={active ? 'page' : undefined}
                  className={`relative py-1.5 text-[13.5px] leading-none whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0022ff] rounded-sm ${
                    active
                      ? 'text-[#0022ff] font-semibold'
                      : 'text-[#686868] hover:text-[#111111] font-medium'
                  }`}
                >
                  <span>{item.label}</span>
                  {active ? (
                    <span
                      aria-hidden="true"
                      className="absolute left-0 right-0 -bottom-[2px] h-[1.5px] bg-[#0022ff]"
                    />
                  ) : null}
                </button>
              );
            })}
          </div>

          {/* Right slot: Minimal single #0022ff pill CTA (mailto) + mobile menu toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={CONTACT_INFO.emailHref}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#0022ff] hover:bg-[#111111] text-[#f5f5f5] px-4 py-2 text-[12.5px] sm:text-[13px] font-medium leading-none whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0022ff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f5f5f5]"
            >
              <span>Email</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-menu"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-full border border-[#111111]/12 text-[#111111] hover:border-[#0022ff] hover:text-[#0022ff] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0022ff]"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </nav>

        <NotchCorner side="right" overCobalt={overCobalt} />
      </div>

      {/* Mobile navigation dropdown */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id="mobile-nav-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="pointer-events-auto md:hidden w-[calc(100%-24px)] max-w-[420px] mt-2 rounded-2xl bg-[#f5f5f5] border border-[#111111]/14 shadow-[0_18px_40px_-18px_rgba(17,17,17,0.35)] p-2"
          >
            <div className="flex flex-col divide-y divide-[#111111]/8">
              {NAV_ITEMS.map((item) => {
                const active = isNavItemActive(item);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavClick(item)}
                    className={`w-full text-left px-4 py-3 text-sm rounded-lg transition-colors cursor-pointer ${
                      active
                        ? 'text-[#0022ff] font-semibold bg-[#0022ff]/6'
                        : 'text-[#111111] font-medium hover:bg-[#111111]/5'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
