import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ContactFooter } from '@/src/components/ContactFooter';
import { PROJECTS, type ProjectItem } from '@/src/data/portfolioData';
import { filterProjectsByCategory } from '@/src/utils/portfolioLogic';

interface WorkPageProps {
  onSelectProject: (project: ProjectItem) => void;
  onOpenContact: () => void;
}

const CATEGORIES = ['All', 'Motion', 'Architecture', 'Editorial', 'Identity'] as const;

export function WorkPage({ onSelectProject, onOpenContact }: WorkPageProps) {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const filtered = filterProjectsByCategory(PROJECTS, activeCategory);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.35 }}
      className="min-h-screen bg-bg pt-28"
    >
      <main className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16 pb-20">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs text-muted hover:text-text-primary transition-colors mb-8"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to home</span>
        </Link>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs text-muted uppercase tracking-[0.3em] mb-3">Archive</p>
            <h1 className="text-4xl md:text-6xl font-normal tracking-tight text-text-primary">
              Selected <span className="font-display italic">work</span>
            </h1>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1 p-1.5 sm:p-1 rounded-2xl sm:rounded-full bg-white/75 backdrop-blur-md border border-[#111111]/10"
          >
            {CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-1.5 rounded-full text-xs whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0022ff] ${
                    active
                      ? 'bg-[#111111] text-[#f5f5f5] font-medium'
                      : 'text-muted hover:text-[#111111]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={() => onSelectProject(project)}
              className="group bg-white/75 backdrop-blur-md border border-[#111111]/10 rounded-3xl overflow-hidden text-left hover:border-[#0022ff]/50 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0022ff]"
            >
              <div className="aspect-[16/10] w-full overflow-hidden relative bg-[#e8e8e8]">
                <img
                  src={project.image}
                  alt={project.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 halftone-overlay opacity-15 mix-blend-multiply"
                />
              </div>
              <div className="p-6 flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs text-muted mb-1">
                    {project.category} · {project.client} · {project.year}
                  </p>
                  <h2 className="text-2xl font-display italic text-text-primary">
                    {project.title}
                  </h2>
                  <p className="text-sm text-muted mt-2 line-clamp-2">{project.summary}</p>
                </div>
                <span className="w-9 h-9 rounded-full border border-[#111111]/12 bg-white/80 flex items-center justify-center shrink-0 text-muted group-hover:text-[#0022ff] group-hover:border-[#0022ff]/40 transition-colors">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </main>

      <ContactFooter onOpenContact={onOpenContact} />
    </motion.div>
  );
}
