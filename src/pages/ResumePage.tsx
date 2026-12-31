import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ContactFooter } from '@/src/components/ContactFooter';
import { ResumeSection } from '@/src/components/sections/resume/resume-section';

interface ResumePageProps {
  onOpenContact: () => void;
}

export function ResumePage({ onOpenContact }: ResumePageProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.35 }}
      className="min-h-screen bg-[#f5f5f5] pt-24 md:pt-28"
    >
      <div className="no-print max-w-[1160px] mx-auto px-6 md:px-10 lg:px-14 pt-2">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs font-medium text-[#686868] hover:text-[#111111] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0022ff] rounded-sm"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Back to home</span>
        </Link>
      </div>

      <main>
        <ResumeSection variant="page" />
      </main>

      <div className="no-print">
        <ContactFooter onOpenContact={onOpenContact} />
      </div>
    </motion.div>
  );
}
