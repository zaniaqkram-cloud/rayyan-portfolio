import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { JOURNAL_ENTRIES, type JournalEntry } from '@/src/data/portfolioData';
import { JournalThumbnail } from './ArtworkVisual';

interface JournalProps {
  onSelectEntry: (entry: JournalEntry) => void;
}

export function Journal({ onSelectEntry }: JournalProps) {
  return (
    <section id="journal" className="bg-bg py-16 md:py-24">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
          viewport={{ once: true, margin: '-100px' }}
          className="flex items-end justify-between gap-6 mb-10 md:mb-14"
        >
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span aria-hidden="true" className="w-8 h-px bg-[#111111]/15" />
              <span className="text-xs text-muted uppercase tracking-[0.3em]">Journal</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-normal tracking-tight text-text-primary mb-3">
              Recent <span className="font-display italic">thoughts</span>
            </h2>
            <p className="text-sm md:text-base text-muted max-w-md">
              Essays on interaction craft, architectural rhythm, and software systems.
            </p>
          </div>

          <Link
            to="/journal"
            className="hidden md:inline-flex relative group rounded-full text-sm whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0022ff]"
          >
            <span
              aria-hidden="true"
              className="absolute -inset-[2px] rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
            />
            <span className="relative z-10 inline-flex items-center gap-2 rounded-full border border-[#111111]/12 group-hover:border-transparent bg-white/75 backdrop-blur-md px-5 py-2.5 text-[#111111] transition-colors duration-200">
              <span>View all</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </span>
          </Link>
        </motion.div>

        {/* Horizontal Journal Pills */}
        <div className="flex flex-col gap-4">
          {JOURNAL_ENTRIES.map((entry, idx) => (
            <motion.button
              key={entry.id}
              type="button"
              onClick={() => onSelectEntry(entry)}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.06, ease: [0.25, 0.1, 0.25, 1] }}
              viewport={{ once: true, margin: '-60px' }}
              className="group w-full flex items-center justify-between gap-4 sm:gap-6 p-4 pr-6 rounded-[40px] sm:rounded-full bg-white/65 hover:bg-white/95 backdrop-blur-md border border-[#111111]/10 transition-colors duration-300 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0022ff] cursor-pointer"
            >
              <div className="flex items-center gap-4 sm:gap-6 min-w-0">
                <JournalThumbnail motif={entry.motif} />
                <div className="min-w-0">
                  <h3 className="text-base sm:text-xl font-normal text-[#111111] group-hover:text-[#0022ff] transition-colors truncate">
                    {entry.title}
                  </h3>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-muted mt-1">
                    <span>{entry.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{entry.readTime}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{entry.date}</span>
                  </div>
                </div>
              </div>

              <span
                aria-hidden="true"
                className="w-10 h-10 rounded-full border border-[#111111]/12 group-hover:border-[#0022ff]/50 flex items-center justify-center shrink-0 text-muted group-hover:text-[#111111] transition-all duration-300 group-hover:scale-105"
              >
                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </motion.button>
          ))}
        </div>

        <div className="mt-8 flex md:hidden justify-center">
          <Link
            to="/journal"
            className="inline-flex items-center gap-2 rounded-full border border-[#111111]/12 bg-white/80 backdrop-blur-md px-6 py-3 text-sm text-[#111111] hover:border-[#0022ff] transition-colors"
          >
            <span>View all</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
