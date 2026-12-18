import { motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { JournalThumbnail } from '@/src/components/ArtworkVisual';
import { ContactFooter } from '@/src/components/ContactFooter';
import { JOURNAL_ENTRIES, type JournalEntry } from '@/src/data/portfolioData';

interface JournalPageProps {
  onSelectEntry: (entry: JournalEntry) => void;
  onOpenContact: () => void;
}

export function JournalPage({ onSelectEntry, onOpenContact }: JournalPageProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.35 }}
      className="min-h-screen bg-bg pt-28"
    >
      <main className="max-w-[1000px] mx-auto px-6 md:px-10 lg:px-16 pb-20">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs text-muted hover:text-text-primary transition-colors mb-8"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to home</span>
        </Link>

        <p className="text-xs text-muted uppercase tracking-[0.3em] mb-3">Writing</p>
        <h1 className="text-4xl md:text-6xl font-normal tracking-tight text-text-primary mb-12">
          Recent <span className="font-display italic">thoughts</span>
        </h1>

        <div className="space-y-4">
          {JOURNAL_ENTRIES.map((entry) => (
            <button
              key={entry.id}
              type="button"
              onClick={() => onSelectEntry(entry)}
              className="group w-full flex flex-col sm:flex-row sm:items-center justify-between gap-5 p-6 rounded-3xl bg-white/65 hover:bg-white/95 backdrop-blur-md border border-[#111111]/10 transition-colors text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0022ff]"
            >
              <div className="flex items-start sm:items-center gap-5">
                <JournalThumbnail motif={entry.motif} />
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-muted mb-1">
                    <span>{entry.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{entry.readTime}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{entry.date}</span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-display italic text-text-primary">
                    {entry.title}
                  </h2>
                  <p className="text-sm text-muted mt-1 max-w-xl">{entry.excerpt}</p>
                </div>
              </div>

              <span className="w-10 h-10 rounded-full border border-[#111111]/12 bg-white/80 flex items-center justify-center shrink-0 text-muted group-hover:text-[#0022ff] group-hover:border-[#0022ff]/40 transition-colors self-end sm:self-center">
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </button>
          ))}
        </div>
      </main>

      <ContactFooter onOpenContact={onOpenContact} />
    </motion.div>
  );
}
