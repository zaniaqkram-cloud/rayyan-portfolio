/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { LoadingScreen } from '@/src/components/LoadingScreen';
import { Navbar } from '@/src/components/Navbar';
import {
  ContactModal,
  ProjectModal,
} from '@/src/components/PortfolioModals';
import type { ProjectItem } from '@/src/data/portfolioData';
import { Index } from '@/src/pages/Index';
import { ResumePage } from '@/src/pages/ResumePage';
import { WorkPage } from '@/src/pages/WorkPage';
import { shouldSkipLoadingFromSearch } from '@/src/utils/portfolioLogic';

function ScrollToTopOnRouteChange() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

function AppShell() {
  const location = useLocation();
  const [isLoading, setIsLoading] = useState(() =>
    shouldSkipLoadingFromSearch(window.location.search)
      ? false
      : true
  );
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <div className="min-h-screen bg-bg text-text-primary font-sans">
      <ScrollToTopOnRouteChange />

      <AnimatePresence>
        {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}
      </AnimatePresence>

      <Navbar onOpenContact={() => setContactOpen(true)} />

      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route
            path="/"
            element={
              <Index
                ready={!isLoading}
                onSelectProject={setSelectedProject}
                onOpenContact={() => setContactOpen(true)}
              />
            }
          />
          <Route
            path="/work"
            element={
              <WorkPage
                onSelectProject={setSelectedProject}
                onOpenContact={() => setContactOpen(true)}
              />
            }
          />
          <Route
            path="/resume"
            element={<ResumePage onOpenContact={() => setContactOpen(true)} />}
          />
          <Route
            path="*"
            element={
              <Index
                ready={!isLoading}
                onSelectProject={setSelectedProject}
                onOpenContact={() => setContactOpen(true)}
              />
            }
          />
        </Routes>
      </AnimatePresence>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
