import { Mail } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  CONTACT_INFO,
  EXTERNAL_LINK_PROPS,
  NAV_ITEMS,
  PROFILE_SOCIAL_LINKS,
  type NavItemConfig,
} from '@/src/data/links';
import { HERO_HLS_URL } from '@/src/data/portfolioData';
import { HlsVideo } from './HlsVideo';

interface ContactFooterProps {
  onOpenContact: () => void;
}

export function ContactFooter({ onOpenContact }: ContactFooterProps) {
  const location = useLocation();
  const navigate = useNavigate();

  const handleFooterNav = (item: NavItemConfig) => {
    if (item.route) {
      navigate(item.route);
      return;
    }

    if (item.sectionId) {
      if (location.pathname === '/') {
        const el = document.getElementById(item.sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      } else {
        navigate('/');
        window.setTimeout(() => {
          const el = document.getElementById(item.sectionId!);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 120);
      }
    }
  };

  return (
    <footer
      id="contact"
      className="relative bg-bg pt-20 md:pt-24 pb-8 md:pb-12 overflow-hidden"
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

      {/* CTA */}
      <div className="relative z-10 max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16 text-center mb-16 md:mb-24">
        <p className="text-xs text-muted uppercase tracking-[0.3em] mb-4">Start a conversation</p>
        <h2 className="text-3xl sm:text-5xl md:text-6xl font-normal tracking-tight text-text-primary mb-8 max-w-2xl mx-auto">
          Let&apos;s build something <span className="font-display italic">enduring</span> together.
        </h2>

        <div className="inline-flex flex-wrap items-center justify-center gap-4">
          <a
            href={CONTACT_INFO.emailHref}
            className="relative group rounded-full text-sm whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0022ff]"
          >
            <span
              aria-hidden="true"
              className="absolute -inset-[2px] rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
            />
            <span className="relative z-10 inline-flex items-center gap-2.5 rounded-full bg-white/80 backdrop-blur-md border border-[#111111]/12 group-hover:border-transparent px-7 py-3.5 text-[#111111] transition-colors duration-200 font-medium">
              <Mail className="w-4 h-4 text-[#0022ff]" aria-hidden="true" />
              <span>{CONTACT_INFO.email}</span>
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

      {/* Footer Bar: Section anchors, /resume, LinkedIn, GitHub (no project links) */}
      <div className="relative z-10 max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16 pt-8 border-t border-[#111111]/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted">
        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2"
        >
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleFooterNav(item)}
              className="text-[#686868] hover:text-[#0022ff] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0022ff] rounded"
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
          {PROFILE_SOCIAL_LINKS.map((link) => (
            <a
              key={link.id}
              href={link.href}
              {...EXTERNAL_LINK_PROPS}
              className="text-[#111111]/85 hover:text-[#0022ff] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0022ff] rounded"
            >
              {link.label}
            </a>
          ))}
          <span aria-hidden="true" className="text-[#111111]/20">
            ·
          </span>
          <a
            href={CONTACT_INFO.emailHref}
            className="text-[#686868] hover:text-[#0022ff] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0022ff] rounded"
          >
            {CONTACT_INFO.email}
          </a>
        </div>
      </div>
    </footer>
  );
}
