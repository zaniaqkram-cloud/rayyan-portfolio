import { motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ContactFooter } from '@/src/components/ContactFooter';

interface ResumePageProps {
  onOpenContact: () => void;
}

const EXPERIENCE = [
  {
    period: '2021 — Present',
    role: 'Principal & Founder',
    org: 'Smith Studio · Chicago',
    description:
      'Directing brand architecture, spatial digital flagships, and design-engineering systems for automotive, cultural, and architectural institutions.',
  },
  {
    period: '2017 — 2021',
    role: 'Staff Design Technologist',
    org: 'Northstar Systems',
    description:
      'Led interactive prototyping and production React/WebGL rendering pipelines across multi-brand consumer design platforms.',
  },
  {
    period: '2013 — 2017',
    role: 'Senior Interactive Designer',
    org: 'Atelier Dearborn',
    description:
      'Crafted editorial monographs, custom typographic specimens, and responsive web applications.',
  },
];

const EDUCATION = [
  {
    period: '2023 — Present',
    title: 'Visiting Research Fellow, Human-Computer Interaction',
    institution: 'Chicago Institute of Design & Computing',
  },
  {
    period: '2009 — 2013',
    title: 'B.S. in Computer Science & Visual Communication',
    institution: 'University of Illinois',
  },
];

export function ResumePage({ onOpenContact }: ResumePageProps) {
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

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-10 border-b border-[#111111]/10">
          <div>
            <p className="text-xs text-muted uppercase tracking-[0.3em] mb-3">Curriculum Vitae</p>
            <h1 className="text-4xl md:text-6xl font-display italic text-text-primary">
              Michael Smith
            </h1>
            <p className="text-sm md:text-base text-muted mt-3 max-w-xl">
              Creative, Fullstack Engineer, Founder, and Scholar based in Chicago. Over 20 years
              crafting digital products, interactive motion systems, and architectural web
              experiences.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenContact}
            className="relative group rounded-full text-sm whitespace-nowrap shrink-0 self-start sm:self-end cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0022ff]"
          >
            <span
              aria-hidden="true"
              className="absolute -inset-[2px] rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
            />
            <span className="relative z-10 inline-flex items-center gap-2 rounded-full bg-white/80 backdrop-blur-sm border border-[#111111]/12 group-hover:border-transparent px-5 py-2.5 text-[#111111] transition-colors">
              <span>Request full CV</span>
              <ArrowUpRight className="w-4 h-4" />
            </span>
          </button>
        </div>

        {/* Experience */}
        <section className="py-12 border-b border-[#111111]/10">
          <h2 className="text-xs text-muted uppercase tracking-[0.3em] mb-8">Experience</h2>
          <div className="space-y-8">
            {EXPERIENCE.map((item) => (
              <div
                key={item.period}
                className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-baseline"
              >
                <span className="md:col-span-4 text-xs text-muted tabular-nums">{item.period}</span>
                <div className="md:col-span-8">
                  <h3 className="text-xl font-display italic text-text-primary">{item.role}</h3>
                  <p className="text-sm text-[#0022ff] font-medium mt-0.5 mb-2">{item.org}</p>
                  <p className="text-sm text-muted leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Education */}
        <section className="py-12 border-b border-[#111111]/10">
          <h2 className="text-xs text-muted uppercase tracking-[0.3em] mb-8">
            Education &amp; Scholarship
          </h2>
          <div className="space-y-6">
            {EDUCATION.map((edu) => (
              <div
                key={edu.title}
                className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-baseline"
              >
                <span className="md:col-span-4 text-xs text-muted tabular-nums">{edu.period}</span>
                <div className="md:col-span-8">
                  <h3 className="text-lg text-text-primary font-medium">{edu.title}</h3>
                  <p className="text-sm text-muted mt-1">{edu.institution}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Capabilities */}
        <section className="py-12">
          <h2 className="text-xs text-muted uppercase tracking-[0.3em] mb-8">Capabilities</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-white/70 backdrop-blur-md border border-[#111111]/10">
              <h3 className="text-base font-display italic text-text-primary mb-2">
                Creative Direction
              </h3>
              <p className="text-xs text-muted leading-relaxed">
                Editorial Systems · Brand Identity · Art Direction · Visual Monographs
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-white/70 backdrop-blur-md border border-[#111111]/10">
              <h3 className="text-base font-display italic text-text-primary mb-2">
                Motion &amp; Interaction
              </h3>
              <p className="text-xs text-muted leading-relaxed">
                GSAP Choreography · Framer Motion · Scroll-Driven Storytelling · HLS Media
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-white/70 backdrop-blur-md border border-[#111111]/10">
              <h3 className="text-base font-display italic text-text-primary mb-2">
                Fullstack Engineering
              </h3>
              <p className="text-xs text-muted leading-relaxed">
                React &amp; TypeScript · Design Tokens · Scalable APIs · Performance Tuning
              </p>
            </div>
          </div>
        </section>
      </main>

      <ContactFooter onOpenContact={onOpenContact} />
    </motion.div>
  );
}
