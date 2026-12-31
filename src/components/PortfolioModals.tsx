import { useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Mail, CheckCircle2, X } from 'lucide-react';
import { CONTACT_INFO } from '@/src/data/links';
import type { ExplorationItem, JournalEntry, ProjectItem } from '@/src/data/portfolioData';
import { validateContactForm, type ContactFormInput } from '@/src/utils/portfolioLogic';
import { ExplorationVectorArt, JournalThumbnail } from './ArtworkVisual';

function useEscapeKey(active: boolean, onClose: () => void) {
  useEffect(() => {
    if (!active) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [active, onClose]);
}

export function ProjectModal({
  project,
  onClose,
}: {
  project: ProjectItem | null;
  onClose: () => void;
}) {
  useEscapeKey(Boolean(project), onClose);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] bg-[#111111]/40 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl bg-[#f5f5f5]/95 backdrop-blur-xl border border-[#111111]/12 rounded-3xl overflow-hidden shadow-2xl shadow-[#111111]/15 my-auto max-h-[90vh] flex flex-col"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-white/85 backdrop-blur-sm border border-[#111111]/15 flex items-center justify-center text-[#111111] hover:border-[#0022ff] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0022ff]"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="overflow-y-auto">
              <div className="relative aspect-[16/9] w-full bg-[#e8e8e8] overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#f5f5f5] via-transparent to-transparent"
                />
              </div>

              <div className="p-6 sm:p-8 space-y-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-muted uppercase tracking-[0.2em] mb-2">
                    <span>{project.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.client}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{project.year}</span>
                  </div>
                  <h2
                    id="project-modal-title"
                    className="text-3xl sm:text-4xl font-display italic text-text-primary"
                  >
                    {project.title}
                  </h2>
                  <p className="text-sm text-muted mt-1">{project.role}</p>
                </div>

                <p className="text-sm sm:text-base text-text-primary/90 leading-relaxed">
                  {project.summary}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-[#111111]/10">
                  <div>
                    <h3 className="text-xs text-muted uppercase tracking-[0.2em] mb-2">Challenge</h3>
                    <p className="text-sm text-muted leading-relaxed">{project.challenge}</p>
                  </div>
                  <div>
                    <h3 className="text-xs text-muted uppercase tracking-[0.2em] mb-2">Outcome</h3>
                    <p className="text-sm text-muted leading-relaxed">{project.outcome}</p>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#111111]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-muted">
                  <div>
                    <span className="text-text-primary font-medium">Deliverables: </span>
                    {project.deliverables.join(' · ')}
                  </div>
                  <div className="tabular-nums text-[#0022ff] font-medium">{project.metrics}</div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function JournalModal({
  entry,
  onClose,
}: {
  entry: JournalEntry | null;
  onClose: () => void;
}) {
  useEscapeKey(Boolean(entry), onClose);

  return (
    <AnimatePresence>
      {entry && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="journal-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] bg-[#111111]/40 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl bg-[#f5f5f5]/95 backdrop-blur-xl border border-[#111111]/12 rounded-3xl p-6 sm:p-10 shadow-2xl shadow-[#111111]/15 max-h-[88vh] overflow-y-auto"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close journal entry"
              className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/85 border border-[#111111]/15 flex items-center justify-center text-[#111111] hover:border-[#0022ff] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0022ff]"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-4 mb-6">
              <JournalThumbnail motif={entry.motif} />
              <div className="text-xs text-muted flex flex-wrap items-center gap-2">
                <span>{entry.category}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{entry.readTime}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{entry.date}</span>
              </div>
            </div>

            <h2
              id="journal-modal-title"
              className="text-3xl sm:text-4xl font-display italic text-text-primary mb-4 pr-8"
            >
              {entry.title}
            </h2>

            <p className="text-base text-text-primary/85 leading-relaxed mb-6 pb-6 border-b border-[#111111]/10">
              {entry.excerpt}
            </p>

            <div className="space-y-4 text-sm sm:text-base text-muted leading-relaxed">
              {entry.paragraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function LightboxModal({
  item,
  items,
  onSelect,
  onClose,
}: {
  item: ExplorationItem | null;
  items: ExplorationItem[];
  onSelect: (next: ExplorationItem) => void;
  onClose: () => void;
}) {
  useEscapeKey(Boolean(item), onClose);

  const currentIdx = item ? items.findIndex((x) => x.id === item.id) : -1;
  const goPrev = () => {
    if (currentIdx < 0) return;
    onSelect(items[(currentIdx - 1 + items.length) % items.length]);
  };
  const goNext = () => {
    if (currentIdx < 0) return;
    onSelect(items[(currentIdx + 1) % items.length]);
  };

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] bg-[#111111]/45 backdrop-blur-lg flex items-center justify-center p-4 sm:p-8"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl bg-[#f5f5f5]/95 backdrop-blur-xl border border-[#111111]/12 rounded-3xl overflow-hidden shadow-2xl shadow-[#111111]/20"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close lightbox"
              className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-white/85 backdrop-blur-sm border border-[#111111]/15 flex items-center justify-center text-[#111111] hover:border-[#0022ff] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0022ff]"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="aspect-square w-full max-h-[65vh] bg-[#efefef] relative overflow-hidden">
              {item.image ? (
                <img
                  src={item.image}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              ) : item.svgMotif ? (
                <ExplorationVectorArt motif={item.svgMotif} />
              ) : null}
            </div>

            <div className="p-6 flex items-center justify-between gap-4 border-t border-[#111111]/10">
              <div>
                <h2 id="lightbox-title" className="text-2xl font-display italic text-text-primary">
                  {item.title}
                </h2>
                <p className="text-xs text-muted mt-1">
                  {item.medium} · {item.year}
                </p>
                <p className="text-sm text-muted mt-2 max-w-md">{item.caption}</p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous exploration"
                  className="w-10 h-10 rounded-full border border-[#111111]/12 bg-white/80 flex items-center justify-center text-[#111111] hover:border-[#0022ff] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0022ff]"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next exploration"
                  className="w-10 h-10 rounded-full border border-[#111111]/12 bg-white/80 flex items-center justify-center text-[#111111] hover:border-[#0022ff] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0022ff]"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function ContactModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  useEscapeKey(open, onClose);
  const [form, setForm] = useState<ContactFormInput>({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormInput, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const result = validateContactForm(form);
    if (!result.valid) {
      setErrors(result.errors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const handleClose = () => {
    setSubmitted(false);
    setErrors({});
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
          className="fixed inset-0 z-[100] bg-[#111111]/40 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg bg-[#f5f5f5]/95 backdrop-blur-xl border border-[#111111]/12 rounded-3xl p-6 sm:p-8 shadow-2xl shadow-[#111111]/15"
          >
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close contact dialog"
              className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/85 border border-[#111111]/15 flex items-center justify-center text-[#111111] hover:border-[#0022ff] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0022ff]"
            >
              <X className="w-4 h-4" />
            </button>

            {!submitted ? (
              <>
                <p className="text-xs text-muted uppercase tracking-[0.25em] mb-2">Say hi</p>
                <h2
                  id="contact-modal-title"
                  className="text-3xl font-display italic text-text-primary mb-2"
                >
                  Start a conversation
                </h2>
                <p className="text-sm text-muted mb-6">
                  Available for selective commissions, advisory roles, and creative collaborations.
                </p>

                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs text-muted mb-1.5">
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                      placeholder="Your name"
                      className="w-full rounded-xl bg-white/85 border border-[#111111]/12 px-4 py-3 text-sm text-[#111111] placeholder:text-muted/70 focus:outline-none focus:border-[#0022ff]"
                    />
                    {errors.name && (
                      <p role="alert" className="text-xs text-rose-600 mt-1">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="block text-xs text-muted mb-1.5">
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                      placeholder="you@studio.com"
                      className="w-full rounded-xl bg-white/85 border border-[#111111]/12 px-4 py-3 text-sm text-[#111111] placeholder:text-muted/70 focus:outline-none focus:border-[#0022ff]"
                    />
                    {errors.email && (
                      <p role="alert" className="text-xs text-rose-600 mt-1">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs text-muted mb-1.5">
                      Project note
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                      placeholder="Tell me about what you are building..."
                      className="w-full rounded-xl bg-white/85 border border-[#111111]/12 px-4 py-3 text-sm text-[#111111] placeholder:text-muted/70 focus:outline-none focus:border-[#0022ff] resize-none"
                    />
                    {errors.message && (
                      <p role="alert" className="text-xs text-rose-600 mt-1">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                    <a
                      href={CONTACT_INFO.emailHref}
                      className="inline-flex items-center gap-2 text-xs text-muted hover:text-[#111111] transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{CONTACT_INFO.email}</span>
                    </a>

                    <button
                      type="submit"
                      className="relative group rounded-full text-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0022ff]"
                    >
                      <span
                        aria-hidden="true"
                        className="absolute -inset-[2px] rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                      />
                      <span className="relative z-10 block rounded-full bg-[#111111] text-[#f5f5f5] group-hover:bg-white group-hover:text-[#111111] px-6 py-2.5 font-medium transition-colors">
                        Send message
                      </span>
                    </button>
                  </div>
                </form>
              </>
            ) : (
              <div className="py-8 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-white border border-[#0022ff]/30 mx-auto flex items-center justify-center text-[#0022ff]">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h2 className="text-2xl font-display italic text-text-primary">
                  Message received, {form.name.trim()}.
                </h2>
                <p className="text-sm text-muted max-w-sm mx-auto">
                  Thank you for reaching out. Rayyan replies personally within two business days.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setForm({ name: '', email: '', message: '' });
                    handleClose();
                  }}
                  className="mt-2 rounded-full border border-[#111111]/12 bg-white px-6 py-2.5 text-sm text-[#111111] hover:border-[#0022ff] transition-colors cursor-pointer"
                >
                  Done
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
