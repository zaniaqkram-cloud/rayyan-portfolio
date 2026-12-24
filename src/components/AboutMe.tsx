import { useEffect, useRef, useState } from 'react';

const DESKTOP_BG_SRC = '/assets/aistudio/Desktop_-_1_c2aef8a1.png';
const MOBILE_BG_SRC = '/assets/aistudio/iPhone_18_Pro_-_1_d9ab54ea.png';

export function AboutMe() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [hasEntered, setHasEntered] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const syncMotion = () => {
      setReducedMotion(motionQuery.matches);
      if (motionQuery.matches) setHasEntered(true);
    };

    syncMotion();
    motionQuery.addEventListener('change', syncMotion);

    const sectionEl = sectionRef.current;
    if (!sectionEl || motionQuery.matches || hasEntered) {
      return () => motionQuery.removeEventListener('change', syncMotion);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setHasEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(sectionEl);

    return () => {
      observer.disconnect();
      motionQuery.removeEventListener('change', syncMotion);
    };
  }, [hasEntered]);

  return (
    <section
      ref={sectionRef}
      id="about"
      aria-labelledby="about-heading"
      className="relative w-full overflow-hidden bg-[#0022ff] md:bg-[#0021fc] aspect-[804/1748] min-h-[760px] max-h-[960px] md:aspect-[2880/1366] md:min-h-[420px] lg:min-h-[540px] xl:min-h-[680px] md:max-h-[860px]"
    >
      {/* Responsive text-free cobalt-blue portrait artwork */}
      <picture aria-hidden="true" className="absolute inset-0 block w-full h-full pointer-events-none select-none">
        <source media="(min-width: 768px)" srcSet={DESKTOP_BG_SRC} />
        <img
          src={MOBILE_BG_SRC}
          alt=""
          draggable={false}
          className="w-full h-full object-cover object-bottom block select-none pointer-events-none"
        />
      </picture>

      {/* Code-rendered foreground typography */}
      <div className="relative z-10 flex flex-col items-center md:flex-row md:items-stretch w-full h-full px-5 pt-24 md:px-0 md:pt-0">
        {/* Display Wordmark: horizontal top on mobile, flush-left vertical on desktop */}
        <div
          className={`w-full md:w-auto flex justify-center md:items-center md:justify-start md:pl-2 lg:pl-3 xl:pl-4 md:py-3 shrink-0 ${
            reducedMotion
              ? 'opacity-100 translate-x-0 transition-none'
              : 'transition-[transform,opacity] duration-[700ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform'
          } ${hasEntered ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-[72px]'}`}
        >
          <h2
            id="about-heading"
            className="font-display font-bold uppercase text-white tracking-[0.04em] md:tracking-[0.03em] leading-none text-center text-[clamp(2.2rem,10vw,3.4rem)] whitespace-nowrap md:[writing-mode:vertical-rl] md:rotate-180 md:leading-[0.84] md:text-[clamp(2.65rem,5.45vw,5.85rem)]"
          >
            RAYYAN RAO
          </h2>
        </div>

        {/* Quote Block: beneath header on mobile, upper-left beside vertical wordmark on desktop */}
        <div
          className={`mt-5 max-w-[330px] text-center md:text-left md:mt-0 md:pt-24 lg:pt-20 xl:pt-24 md:ml-4 lg:ml-6 xl:ml-8 md:max-w-[205px] lg:max-w-[265px] xl:max-w-[355px] 2xl:max-w-[430px] ${
            reducedMotion
              ? 'opacity-100 translate-y-0 transition-none'
              : 'transition-[transform,opacity] duration-[600ms] ease-out delay-[280ms] will-change-transform'
          } ${hasEntered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[12px]'}`}
        >
          <figure className="relative">
            <span
              aria-hidden="true"
              className="block font-display font-bold text-white/95 text-5xl md:text-4xl lg:text-5xl xl:text-6xl leading-[0.45] mb-1.5 md:mb-2.5 select-none md:-ml-1"
            >
              &ldquo;
            </span>
            <blockquote className="font-sans font-normal md:font-medium italic text-white text-[1.03125rem] sm:text-lg md:text-[0.875rem] lg:text-[1.0625rem] xl:text-[1.3125rem] 2xl:text-[1.5rem] leading-[1.42] md:leading-[1.48] tracking-[-0.005em]">
              QA engineer from Lahore obsessed with the seams between code and experience where
              automation, edge cases, and polish decide if a product holds up
            </blockquote>
            <span
              aria-hidden="true"
              className="block font-display font-bold text-white/95 text-5xl md:text-4xl lg:text-5xl xl:text-6xl leading-[0.55] mt-2 md:mt-2.5 text-right select-none"
            >
              &rdquo;
            </span>
          </figure>
        </div>
      </div>
    </section>
  );
}
