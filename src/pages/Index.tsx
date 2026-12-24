import { motion } from 'framer-motion';
import { AboutMe } from '@/src/components/AboutMe';
import { ContactFooter } from '@/src/components/ContactFooter';
import { Explorations } from '@/src/components/Explorations';
import { Hero } from '@/src/components/Hero';
import { Journal } from '@/src/components/Journal';
import { FeaturedProjectsSection } from '@/src/components/sections/featured-projects/featured-projects-section';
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
  onSelectProject: _onSelectProject,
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
      <div id="work">
        <FeaturedProjectsSection />
      </div>
      <Journal onSelectEntry={onSelectJournal} />
      <Explorations onSelectExploration={onSelectExploration} />
      <Stats />
      <ContactFooter onOpenContact={onOpenContact} />
    </motion.main>
  );
}
