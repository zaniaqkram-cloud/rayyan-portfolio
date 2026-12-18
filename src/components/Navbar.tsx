import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

interface NavbarProps {
  onOpenContact: () => void;
}

export function Navbar({ onOpenContact }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeHomeSection, setActiveHomeSection] = useState<'Home' | 'Work'>('Home');
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 100);

      if (location.pathname === '/') {
        const workEl = document.getElementById('work');
        if (workEl) {
          const rect = workEl.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.45) {
            setActiveHomeSection('Work');
          } else {
            setActiveHomeSection('Home');
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname]);

  const handleLogoClick = () => {
    if (location.pathname === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      navigate('/');
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  const handleNavClick = (item: 'Home' | 'Work' | 'Resume') => {
    if (item === 'Home') {
      if (location.pathname === '/') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        navigate('/');
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
      return;
    }

    if (item === 'Work') {
      if (location.pathname === '/') {
        const workEl = document.getElementById('work');
        if (workEl) {
          workEl.scrollIntoView({ behavior: 'smooth' });
        }
      } else {
        navigate('/work');
      }
      return;
    }

    if (item === 'Resume') {
      navigate('/resume');
    }
  };

  const isNavItemActive = (item: 'Home' | 'Work' | 'Resume'): boolean => {
    if (location.pathname === '/resume') return item === 'Resume';
    if (location.pathname === '/work') return item === 'Work';
    if (location.pathname === '/') return item === activeHomeSection;
    return false;
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-4 md:pt-6 px-4 pointer-events-none">
      <nav
        aria-label="Primary navigation"
        className={`pointer-events-auto inline-flex items-center rounded-full backdrop-blur-md border border-white/10 bg-surface px-2 py-2 transition-shadow duration-300 ${
          isScrolled ? 'shadow-md shadow-black/10' : ''
        }`}
      >
        {/* Logo */}
        <button
          type="button"
          onClick={handleLogoClick}
          aria-label="Michael Smith Home"
          className="relative w-9 h-9 rounded-full p-[2px] group transition-transform duration-300 hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#89AACC] shrink-0 cursor-pointer"
        >
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-full accent-gradient transition-opacity duration-300 opacity-100 group-hover:opacity-0"
          />
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-full accent-gradient-reverse transition-opacity duration-300 opacity-0 group-hover:opacity-100"
          />
          <span className="relative z-10 w-full h-full rounded-full bg-bg flex items-center justify-center font-display italic text-[13px] text-text-primary leading-none">
            JA
          </span>
        </button>

        <span aria-hidden="true" className="hidden sm:block w-px h-5 bg-stroke mx-1" />

        {/* Nav links */}
        <div className="flex items-center gap-0.5 sm:gap-1">
          {(['Home', 'Work', 'Resume'] as const).map((item) => {
            const active = isNavItemActive(item);
            return (
              <button
                key={item}
                type="button"
                onClick={() => handleNavClick(item)}
                className={`text-xs sm:text-sm rounded-full px-3 sm:px-4 py-1.5 sm:py-2 whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#89AACC] cursor-pointer ${
                  active
                    ? 'text-text-primary bg-stroke/50'
                    : 'text-muted hover:text-text-primary hover:bg-stroke/50'
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>

        <span aria-hidden="true" className="w-px h-5 bg-stroke mx-1" />

        {/* Say hi button */}
        <button
          type="button"
          onClick={onOpenContact}
          className="relative group rounded-full text-xs sm:text-sm whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#89AACC] cursor-pointer"
        >
          <span
            aria-hidden="true"
            className="absolute -inset-[2px] rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
          />
          <span className="relative z-10 inline-flex items-center gap-1 rounded-full bg-surface backdrop-blur-md px-3 sm:px-4 py-1.5 sm:py-2 text-text-primary transition-colors duration-200">
            <span>Say hi</span>
            <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              ↗
            </span>
          </span>
        </button>
      </nav>
    </header>
  );
}
