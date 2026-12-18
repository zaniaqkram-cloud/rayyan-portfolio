import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { LOADING_WORDS } from '@/src/data/portfolioData';
import {
  computeEaseOutProgress,
  formatCounterDisplay,
  getNextCyclicIndex,
} from '@/src/utils/portfolioLogic';

interface LoadingScreenProps {
  onComplete: () => void;
}

const LOADING_DURATION_MS = 2700;
const WORD_INTERVAL_MS = 900;
const EXIT_DELAY_MS = 400;

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [count, setCount] = useState(0);
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const wordTimer = window.setInterval(() => {
      setWordIndex((prev) => getNextCyclicIndex(prev, LOADING_WORDS.length));
    }, WORD_INTERVAL_MS);

    let rafId = 0;
    let completeTimer = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const nextCount = computeEaseOutProgress(elapsed, LOADING_DURATION_MS);
      setCount(nextCount);

      if (elapsed < LOADING_DURATION_MS) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        setCount(100);
        completeTimer = window.setTimeout(() => {
          onComplete();
        }, EXIT_DELAY_MS);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.clearInterval(wordTimer);
      window.cancelAnimationFrame(rafId);
      if (completeTimer) {
        window.clearTimeout(completeTimer);
      }
    };
  }, [onComplete]);

  return (
    <motion.div
      data-testid="loading-screen"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] } }}
      className="fixed inset-0 z-[9999] bg-bg flex flex-col justify-between p-6 md:p-10 select-none"
      aria-label="Portfolio loading screen"
    >
      {/* Top-left label */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="text-xs text-muted uppercase tracking-[0.3em]"
      >
        Portfolio
      </motion.div>

      {/* Center rotating words */}
      <div className="flex items-center justify-center overflow-hidden py-4">
        <AnimatePresence mode="wait">
          <motion.span
            key={LOADING_WORDS[wordIndex]}
            initial={{ y: 14, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -14, opacity: 0 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl md:text-6xl lg:text-7xl font-display italic text-text-primary/80"
          >
            {LOADING_WORDS[wordIndex]}
          </motion.span>
        </AnimatePresence>
      </div>

      {/* Bottom counter + progress bar */}
      <div className="flex flex-col gap-5">
        <div className="flex justify-end">
          <span
            data-testid="loading-counter"
            className="text-6xl md:text-8xl lg:text-9xl font-display text-text-primary tabular-nums leading-none"
          >
            {formatCounterDisplay(count)}
          </span>
        </div>

        <div className="w-full h-[3px] bg-stroke/50 overflow-hidden rounded-full">
          <div
            className="h-full w-full accent-gradient origin-left transition-transform duration-75 ease-out"
            style={{
              transform: `scaleX(${count / 100})`,
              boxShadow: '0 0 8px rgba(137, 170, 204, 0.35)',
            }}
          />
        </div>
      </div>
    </motion.div>
  );
}
