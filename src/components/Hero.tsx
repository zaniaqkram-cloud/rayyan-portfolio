import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { HERO_HLS_URL, ROLES } from '@/src/data/portfolioData';
import { getNextCyclicIndex } from '@/src/utils/portfolioLogic';
import { AnimatedGrid } from './AnimatedGrid';
import { HlsVideo } from './HlsVideo';
import { Frame16ParticleLogo } from './ui/frame16-particle-logo';

interface HeroProps {
  ready: boolean;
}

export function Hero({ ready }: HeroProps) {
  const [roleIndex, setRoleIndex] = useState(0);
  const heroRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRoleIndex((prev) => getNextCyclicIndex(prev, ROLES.length));
    }, 2000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!ready || !heroRef.current) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.name-reveal',
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          delay: 0.1,
          ease: 'power3.out',
        }
      );

      gsap.fromTo(
        '.blur-in',
        { opacity: 0, filter: 'blur(10px)', y: 20 },
        {
          opacity: 1,
          filter: 'blur(0px)',
          y: 0,
          duration: 1,
          stagger: 0.1,
          delay: 0.3,
          ease: 'power3.out',
        }
      );
    }, heroRef);

    return () => ctx.revert();
  }, [ready]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative min-h-screen w-full overflow-x-clip overflow-y-clip flex flex-col items-start justify-center bg-bg pt-20 pb-24"
    >
      {/* Background HLS Video */}
      <HlsVideo src={HERO_HLS_URL} />

      {/* Light Paper Wash */}
      <div aria-hidden="true" className="absolute inset-0 bg-[#f5f5f5]/55 pointer-events-none" />

      {/* Animated Grid Backdrop */}
      <AnimatedGrid fade className="z-0" />

      {/* Bottom Fade */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-[#f5f5f5] to-transparent pointer-events-none z-[1]"
      />

      {/* Left-Aligned Hero Content Column */}
      <div className="relative z-20 w-full max-w-[1200px] mr-auto px-6 md:px-10 lg:px-16 pointer-events-none">
        <div className="max-w-2xl flex flex-col items-start text-left">
          <p className="blur-in text-xs text-muted uppercase tracking-[0.3em] mb-8">
            COLLECTION &apos;26
          </p>

          <h1 className="name-reveal text-[2.75rem] md:text-5xl lg:text-[3.75rem] xl:text-[5.25rem] font-display font-normal leading-[0.95] tracking-tight text-text-primary mb-6">
            Rayyan Rao
          </h1>

          <p className="blur-in text-base md:text-lg text-muted mb-6">
            A{' '}
            <span
              key={roleIndex}
              className="font-display italic text-text-primary animate-role-fade-in inline-block text-xl md:text-2xl mx-1"
            >
              {ROLES[roleIndex]}
            </span>{' '}
            lives in Lahore.
          </p>

          <p className="blur-in text-sm md:text-base text-muted max-w-md mb-12 leading-relaxed">
            Designing seamless digital interactions by focusing on the unique nuances which bring
            systems to life.
          </p>

          <div className="blur-in inline-flex flex-wrap items-center justify-start gap-4 pointer-events-auto">
            {/* See Works solid CTA */}
            <button
              type="button"
              onClick={() => scrollToSection('work')}
              className="relative group rounded-full text-sm transition-transform duration-300 hover:scale-105 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0022ff] cursor-pointer"
            >
              <span
                aria-hidden="true"
                className="absolute -inset-[2px] rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
              />
              <span className="relative z-10 block rounded-full px-7 py-3.5 bg-[#111111] text-[#f5f5f5] group-hover:bg-[#f5f5f5] group-hover:text-[#111111] transition-colors duration-300 font-medium">
                See Works
              </span>
            </button>

            {/* Reach out... outlined CTA */}
            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="relative group rounded-full text-sm transition-transform duration-300 hover:scale-105 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0022ff] cursor-pointer"
            >
              <span
                aria-hidden="true"
                className="absolute -inset-[2px] rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
              />
              <span className="relative z-10 block rounded-full px-7 py-3.5 border border-[#111111]/15 group-hover:border-transparent bg-white/75 backdrop-blur-md text-[#111111] transition-colors duration-300 font-medium">
                Reach out...
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Dominant Right-Edge Editorial Frame 16 R Monogram */}
      <div className="relative z-10 mt-8 self-end -mr-14 -mb-24 w-[94vw] max-w-[420px] md:mt-0 md:mr-0 md:mb-0 md:max-w-none md:absolute md:top-[6%] lg:top-[5%] md:-right-[14%] lg:-right-[13%] xl:-right-[10%] md:w-[min(60vw,94vh)] lg:w-[min(64vw,98vh)] xl:w-[min(68vw,104vh)]">
        <Frame16ParticleLogo
          color="#0022ff"
          density={1.65}
          size={1.25}
          dispersion={128}
          scale={1.0025}
        />
      </div>
    </section>
  );
}
