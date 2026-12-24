import { useEffect, useRef, useState } from 'react';

const DESKTOP_BG_SRC = '/about/about-desktop.webp';
const LAPTOP_BG_SRC = '/about/about-laptop.webp';
const TABLET_BG_SRC = '/about/about-tablet.webp';
const MOBILE_BG_SRC = '/about/about-mobile.webp';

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
      className="relative w-full overflow-hidden bg-[#0023fd] aspect-[5160/11184] min-h-[760px] max-h-[960px] md:aspect-[6144/8192] md:min-h-[840px] md:max-h-[1080px] lg:aspect-[6400/4000] lg:min-h-[600px] lg:max-h-[860px] xl:aspect-[10240/5760] xl:min-h-[680px] xl:max-h-[900px]"
    >
      {/* Responsive cobalt-blue + mint-green monogram portrait artwork */}
      <picture
        aria-hidden="true"
        className="absolute inset-0 block w-full h-full pointer-events-none select-none"
      >
        <source media="(min-width: 1280px)" srcSet={DESKTOP_BG_SRC} />
        <source media="(min-width: 1024px)" srcSet={LAPTOP_BG_SRC} />
        <source media="(min-width: 768px)" srcSet={TABLET_BG_SRC} />
        <img
          src={MOBILE_BG_SRC}
          alt=""
          draggable={false}
          className="object-cover object-bottom w-full h-full block select-none pointer-events-none"
        />
      </picture>

      {/* Code-rendered foreground typography */}
      <div className="relative z-10 flex flex-col items-center lg:flex-row lg:items-stretch w-full h-full px-5 pt-24 md:px-10 md:pt-28 lg:px-0 lg:pt-0">
        {/* Display Wordmark: horizontal top below lg, flush-left vertical at lg+ */}
        <div
          className={`w-full lg:w-auto flex justify-center lg:items-center lg:justify-start lg:pl-3 xl:pl-4 lg:py-4 shrink-0 ${
            reducedMotion
              ? 'opacity-100 translate-x-0 transition-none'
              : 'transition-[transform,opacity] duration-[700ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform'
          } ${hasEntered ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-[72px]'}`}
        >
          <h2
            id="about-heading"
            className="font-display font-bold uppercase text-white tracking-[0.04em] lg:tracking-[0.03em] leading-none text-center text-[clamp(2.2rem,10vw,3.5rem)] md:text-[clamp(3.25rem,8vw,4.5rem)] whitespace-nowrap lg:[writing-mode:vertical-rl] lg:rotate-180 lg:leading-[0.84] lg:text-[clamp(3.5rem,5.4vw,6.2rem)]"
          >
            RAYYAN RAO
          </h2>
        </div>

        {/* Quote Block: stacked between header and portrait below lg, upper-left cobalt zone at lg+ */}
        <div
          className={`mt-5 md:mt-6 max-w-[330px] md:max-w-[540px] text-center lg:text-left lg:mt-0 lg:pt-24 xl:pt-28 lg:ml-5 xl:ml-8 lg:max-w-[275px] xl:max-w-[395px] 2xl:max-w-[460px] ${
            reducedMotion
              ? 'opacity-100 translate-y-0 transition-none'
              : 'transition-[transform,opacity] duration-[600ms] ease-out delay-[280ms] will-change-transform'
          } ${hasEntered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[12px]'}`}
        >
          <figure className="relative">
            <span
              aria-hidden="true"
              className="block font-display font-bold text-white/95 text-5xl md:text-6xl lg:text-5xl xl:text-6xl leading-[0.45] mb-1.5 md:mb-2 lg:mb-2.5 select-none lg:-ml-1"
            >
              &ldquo;
            </span>
            <blockquote className="font-sans font-normal lg:font-medium italic text-white text-[1.03125rem] sm:text-lg md:text-[1.3125rem] lg:text-[1.0625rem] xl:text-[1.375rem] 2xl:text-[1.55rem] leading-[1.42] md:leading-[1.42] lg:leading-[1.48] tracking-[-0.005em]">
              QA engineer from Lahore obsessed with the seams between code and experience where
              automation, edge cases, and polish decide if a product holds up
            </blockquote>
            <span
              aria-hidden="true"
              className="block font-display font-bold text-white/95 text-5xl md:text-6xl lg:text-5xl xl:text-6xl leading-[0.55] mt-2 md:mt-2.5 text-right select-none"
            >
              &rdquo;
            </span>
          </figure>
        </div>
      </div>
    </section>
  );
}
