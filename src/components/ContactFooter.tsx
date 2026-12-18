import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Mail } from 'lucide-react';
import { HERO_HLS_URL, SOCIAL_LINKS } from '@/src/data/portfolioData';
import { HlsVideo } from './HlsVideo';

interface ContactFooterProps {
  onOpenContact: () => void;
}

const MARQUEE_PHRASES = Array.from({ length: 10 }, () => 'BUILDING THE FUTURE • ');

export function ContactFooter({ onOpenContact }: ContactFooterProps) {
  const marqueeRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = marqueeRef.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.to(el, {
        xPercent: -50,
        duration: 40,
        ease: 'none',
        repeat: -1,
      });
    }, marqueeRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      id="contact"
      className="relative bg-bg pt-16 md:pt-20 pb-8 md:pb-12 overflow-hidden border-t border-[#111111]/10"
    >
      {/* Flipped Background HLS Video */}
      <HlsVideo src={HERO_HLS_URL} flipped />

      {/* Light Editorial Wash */}
      <div aria-hidden="true" className="absolute inset-0 bg-[#f5f5f5]/75 pointer-events-none" />

      {/* Top Fade into Contact */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-[#f5f5f5] to-transparent pointer-events-none"
      />

      {/* GSAP Infinite Marquee */}
      <div className="relative z-10 overflow-hidden py-8 md:py-12 border-y border-[#111111]/10 mb-14 md:mb-20 select-none">
        <div ref={marqueeRef} className="flex w-max whitespace-nowrap will-change-transform">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center">
              {MARQUEE_PHRASES.map((phrase, idx) => (
                <span
                  key={`${dup}-${idx}`}
                  className="text-4xl sm:text-6xl md:text-7xl font-display italic text-[#111111]/85 tracking-tight mr-4"
                >
                  {phrase}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="relative z-10 max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16 text-center mb-16 md:mb-24">
        <p className="text-xs text-muted uppercase tracking-[0.3em] mb-4">Start a conversation</p>
        <h2 className="text-3xl sm:text-5xl md:text-6xl font-normal tracking-tight text-text-primary mb-8 max-w-2xl mx-auto">
          Let&apos;s build something <span className="font-display italic">enduring</span> together.
        </h2>

        <div className="inline-flex flex-wrap items-center justify-center gap-4">
          <a
            href="mailto:hello@michaelsmith.com"
            className="relative group rounded-full text-sm whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0022ff]"
          >
            <span
              aria-hidden="true"
              className="absolute -inset-[2px] rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
            />
            <span className="relative z-10 inline-flex items-center gap-2.5 rounded-full bg-white/80 backdrop-blur-md border border-[#111111]/12 group-hover:border-transparent px-7 py-3.5 text-[#111111] transition-colors duration-200 font-medium">
              <Mail className="w-4 h-4 text-[#0022ff]" />
              <span>hello@michaelsmith.com</span>
            </span>
          </a>

          <button
            type="button"
            onClick={onOpenContact}
            className="rounded-full border border-[#111111]/12 bg-white/60 hover:bg-white backdrop-blur-md px-6 py-3.5 text-sm text-muted hover:text-[#111111] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0022ff] cursor-pointer"
          >
            Send a note ↗
          </button>
        </div>
      </div>

      {/* Footer Bar */}
      <div className="relative z-10 max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16 pt-8 border-t border-[#111111]/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted">
        <div className="flex flex-wrap items-center justify-center gap-5 sm:gap-6">
          {SOCIAL_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#111111] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0022ff] rounded"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2.5 whitespace-nowrap shrink-0">
          <span aria-hidden="true" className="w-2 h-2 rounded-full bg-[#4ade80] animate-pulse" />
          <span className="text-[#111111]/85">Available for projects</span>
        </div>
      </div>
    </footer>
  );
}
