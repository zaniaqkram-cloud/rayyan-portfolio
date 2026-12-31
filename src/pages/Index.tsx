import { motion } from 'framer-motion';
import { AboutMe } from '@/src/components/AboutMe';
import { ContactFooter } from '@/src/components/ContactFooter';
import { Hero } from '@/src/components/Hero';
import { QaMarqueeTape } from '@/src/components/QaMarqueeTape';
import { FeaturedProjectsSection } from '@/src/components/sections/featured-projects/featured-projects-section';
import { HowITestSection } from '@/src/components/sections/how-i-test/how-i-test-section';
import { SkillsQaSystemsSection } from '@/src/components/sections/skills-qa-systems/skills-qa-systems-section';
import type { ProjectItem } from '@/src/data/portfolioData';

interface IndexProps {
  ready: boolean;
  onSelectProject: (project: ProjectItem) => void;
  onOpenContact: () => void;
}

export function Index({
  ready,
  onSelectProject: _onSelectProject,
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
      <HowITestSection />
      <SkillsQaSystemsSection />
      <QaMarqueeTape />
      <ContactFooter onOpenContact={onOpenContact} />
    </motion.main>
  );
}
