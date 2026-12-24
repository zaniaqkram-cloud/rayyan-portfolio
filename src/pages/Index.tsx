import { motion } from 'framer-motion';
import { AboutMe } from '@/src/components/AboutMe';
import { ContactFooter } from '@/src/components/ContactFooter';
import { Explorations } from '@/src/components/Explorations';
import { Hero } from '@/src/components/Hero';
import { Journal } from '@/src/components/Journal';
import { SelectedWorks } from '@/src/components/SelectedWorks';
import { Stats } from '@/src/components/Stats';
import type { ExplorationItem, JournalEntry, ProjectItem } from '@/src/data/portfolioData';

interface IndexProps {
  ready: boolean;
  onSelectProject: (project: ProjectItem) => void;
  onSelectJournal: (entry: JournalEntry) => void;
  onSelectExploration: (item: ExplorationItem) => void;
  onOpenContact: () => void;
}

export function Index({
  ready,
  onSelectProject,
  onSelectJournal,
  onSelectExploration,
  onOpenContact,
}: IndexProps) {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
    >
      <Hero ready={ready} />
      <AboutMe />
      <SelectedWorks onSelectProject={onSelectProject} />
      <Journal onSelectEntry={onSelectJournal} />
      <Explorations onSelectExploration={onSelectExploration} />
      <Stats />
      <ContactFooter onOpenContact={onOpenContact} />
    </motion.main>
  );
}
