import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { EXPLORATIONS, type ExplorationItem } from '@/src/data/portfolioData';
import { ExplorationVectorArt } from './ArtworkVisual';

gsap.registerPlugin(ScrollTrigger);

interface ExplorationsProps {
  onSelectExploration: (item: ExplorationItem) => void;
}

export function Explorations({ onSelectExploration }: ExplorationsProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const leftColRef = useRef<HTMLDivElement | null>(null);
  const rightColRef = useRef<HTMLDivElement | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const leftItems = EXPLORATIONS.filter((item) => item.column === 'left');
  const rightItems = EXPLORATIONS.filter((item) => item.column === 'right');

  useEffect(() => {
    const sectionEl = sectionRef.current;
    const contentEl = contentRef.current;
    if (!sectionEl || !contentEl) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 768px)', () => {
      ScrollTrigger.create({
        trigger: sectionEl,
        start: 'top top',
        end: 'bottom bottom',
        pin: contentEl,
        pinSpacing: false,
      });

      if (leftColRef.current) {
        gsap.fromTo(
          leftColRef.current,
          { y: 120 },
          {
            y: -160,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionEl,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1,
            },
          }
        );
      }

      if (rightColRef.current) {
        gsap.fromTo(
          rightColRef.current,
          { y: 260 },
          {
            y: -260,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionEl,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1.2,
            },
          }
        );
      }
    });

    return () => mm.revert();
  }, []);

  const renderCard = (item: ExplorationItem) => {
    const imgFailed = item.image ? failedImages[item.id] : true;
    const isPhoto = Boolean(item.image && !imgFailed);

    return (
      <button
        key={item.id}
        type="button"
        onClick={() => onSelectExploration(item)}
        aria-label={`Inspect exploration: ${item.title}`}
        style={{ transform: `rotate(${item.rotation}deg)` }}
        className="group relative aspect-square w-full max-w-[320px] rounded-2xl overflow-hidden bg-white/80 border border-[#111111]/12 shadow-lg shadow-[#111111]/8 transition-transform duration-500 hover:scale-[1.03] hover:rotate-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0022ff] cursor-pointer"
      >
        {isPhoto ? (
          <img
            src={item.image}
            alt={`${item.title} visual exploration`}
            referrerPolicy="no-referrer"
            onError={() => setFailedImages((prev) => ({ ...prev, [item.id]: true }))}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : item.svgMotif ? (
          <ExplorationVectorArt motif={item.svgMotif} />
        ) : (
          <div className="w-full h-full bg-white/80 flex items-center justify-center p-6">
            <span className="font-display italic text-xl text-[#111111]">{item.title}</span>
          </div>
        )}

        <div
          aria-hidden="true"
          className={`absolute inset-x-0 bottom-0 p-4 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300 text-left ${
            isPhoto
              ? 'bg-gradient-to-t from-black/80 via-black/40 to-transparent'
              : 'bg-gradient-to-t from-[#f5f5f5]/95 via-[#f5f5f5]/80 to-transparent'
          }`}
        >
          <p className={`text-sm font-display italic ${isPhoto ? 'text-[#f5f5f5]' : 'text-[#111111]'}`}>
            {item.title}
          </p>
          <p className={`text-[11px] ${isPhoto ? 'text-white/75' : 'text-[#686868]'}`}>
            {item.medium}
          </p>
        </div>
      </button>
    );
  };

  return (
    <section
      ref={sectionRef}
      id="explorations"
      className="relative md:min-h-[300vh] bg-bg overflow-x-clip py-16 md:py-0"
    >
      {/* Layer 1: Pinned Center on Desktop, Clean Header on Mobile */}
      <div
        ref={contentRef}
        className="md:h-screen flex flex-col items-center justify-center text-center px-6 relative z-10 pointer-events-none mb-12 md:mb-0"
      >
        <div className="pointer-events-auto max-w-md mx-auto">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span aria-hidden="true" className="w-6 h-px bg-[#111111]/15" />
            <span className="text-xs text-muted uppercase tracking-[0.3em]">Explorations</span>
            <span aria-hidden="true" className="w-6 h-px bg-[#111111]/15" />
          </div>

          <h2 className="text-4xl md:text-6xl font-normal tracking-tight text-text-primary mb-4">
            Visual <span className="font-display italic">playground</span>
          </h2>

          <p className="text-sm md:text-base text-muted mb-8 leading-relaxed">
            Optical studies, spatial typography, and sculptural experiments outside client sprints.
          </p>

          <a
            href="https://dribbble.com"
            target="_blank"
            rel="noopener noreferrer"
            className="relative inline-flex group rounded-full text-sm whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0022ff]"
          >
            <span
              aria-hidden="true"
              className="absolute -inset-[2px] rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
            />
            <span className="relative z-10 inline-flex items-center gap-2 rounded-full border border-[#111111]/12 group-hover:border-transparent bg-white/80 backdrop-blur-md px-6 py-3 text-[#111111] transition-colors duration-200">
              <span>Explore on Dribbble</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </a>
        </div>
      </div>

      {/* Layer 2: Parallax Columns */}
      <div className="relative md:absolute md:inset-x-0 md:top-32 z-20 pointer-events-none">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 grid grid-cols-2 gap-6 sm:gap-12 md:gap-40 items-start">
          <div ref={leftColRef} className="flex flex-col items-center md:items-start gap-8 md:gap-32 pointer-events-auto">
            {leftItems.map(renderCard)}
          </div>
          <div
            ref={rightColRef}
            className="flex flex-col items-center md:items-end gap-8 md:gap-32 pt-10 md:pt-40 pointer-events-auto"
          >
            {rightItems.map(renderCard)}
          </div>
        </div>
      </div>
    </section>
  );
}
