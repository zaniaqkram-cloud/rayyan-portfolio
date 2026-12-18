import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PROJECTS, type ProjectItem } from '@/src/data/portfolioData';

interface SelectedWorksProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function SelectedWorks({ onSelectProject }: SelectedWorksProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section id="work" className="bg-bg py-12 md:py-16">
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
              <span className="text-xs text-muted uppercase tracking-[0.3em]">Selected Work</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-normal tracking-tight text-text-primary mb-3">
              Featured <span className="font-display italic">projects</span>
            </h2>
            <p className="text-sm md:text-base text-muted max-w-md">
              A selection of projects I&apos;ve worked on, from concept to launch.
            </p>
          </div>

          <Link
            to="/work"
            className="hidden md:inline-flex relative group rounded-full text-sm whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0022ff]"
          >
            <span
              aria-hidden="true"
              className="absolute -inset-[2px] rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
            />
            <span className="relative z-10 inline-flex items-center gap-2 rounded-full border border-[#111111]/12 group-hover:border-transparent bg-white/75 backdrop-blur-md px-5 py-2.5 text-[#111111] transition-colors duration-200">
              <span>View all work</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </span>
          </Link>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-6">
          {PROJECTS.map((project, index) => {
            const imgFailed = failedImages[project.id];

            return (
              <motion.button
                key={project.id}
                type="button"
                onClick={() => onSelectProject(project)}
                aria-label={`View ${project.title}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: index * 0.08, ease: [0.25, 0.1, 0.25, 1] }}
                viewport={{ once: true, margin: '-80px' }}
                className={`${project.spanClass} ${project.aspectClass} group relative overflow-hidden bg-white/75 border border-[#111111]/10 rounded-3xl text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0022ff] cursor-pointer min-h-[260px] md:min-h-[340px] shadow-sm`}
              >
                {/* Media or Styled Fallback */}
                {!imgFailed ? (
                  <img
                    src={project.image}
                    alt={`${project.title} showcase`}
                    referrerPolicy="no-referrer"
                    onError={() => setFailedImages((prev) => ({ ...prev, [project.id]: true }))}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                ) : (
                  <div
                    className="absolute inset-0 flex flex-col justify-end p-6"
                    style={{
                      background:
                        'radial-gradient(circle at 30% 30%, rgba(0, 34, 255, 0.08), rgba(245, 245, 245, 1) 75%)',
                    }}
                  >
                    <span className="text-lg font-display italic text-[#111111]">
                      {project.title}
                    </span>
                  </div>
                )}

                {/* Halftone Overlay */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 halftone-overlay opacity-15 mix-blend-multiply pointer-events-none"
                />

                {/* Mobile visible subtle bottom dark scrim over photo so white caption stays legible */}
                <div
                  aria-hidden="true"
                  className="md:hidden absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-black/80 via-black/40 to-transparent pointer-events-none"
                >
                  <p className="text-xs text-white/75 uppercase tracking-[0.2em] mb-1">
                    {project.category} · {project.year}
                  </p>
                  <p className="text-xl font-display italic text-[#f5f5f5]">{project.title}</p>
                </div>

                {/* Desktop Hover Overlay */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[#f5f5f5]/75 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 backdrop-blur-lg transition-all duration-300 flex items-center justify-center p-6 pointer-events-none"
                >
                  <div className="relative p-[2px] rounded-full accent-gradient-animated shadow-lg">
                    <div className="bg-[#141414] text-[#f5f5f5] rounded-full px-6 py-2.5 text-sm font-medium whitespace-nowrap">
                      View — <span className="font-display italic text-base">{project.title}</span>
                    </div>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Mobile View All link */}
        <div className="mt-8 flex md:hidden justify-center">
          <Link
            to="/work"
            className="inline-flex items-center gap-2 rounded-full border border-[#111111]/12 bg-white/80 backdrop-blur-md px-6 py-3 text-sm text-[#111111] hover:border-[#0022ff] transition-colors"
          >
            <span>View all work</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
