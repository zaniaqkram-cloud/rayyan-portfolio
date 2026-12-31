import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { RayyanMonogram } from '@/src/components/Brand/rayyan-monogram';
import { GlassIconReveal } from '@/src/components/ui/liquid-glass-logo-reveal';
import {
  computeOverlayState,
  isSvgMarkup,
  normalizeSvgForTexture,
  shouldSkipPreloader,
  type PreloaderPhase,
} from '@/src/utils/preloaderLogic';

const FALLBACK_LOGO_URL = '/Fevicon.svg';
const HOLD_BEFORE_FADE_MS = 180;
const FADE_DURATION_MS = 520;
const SAFETY_TIMEOUT_MS = 6500;

const PreloaderReadyContext = createContext<boolean>(true);

export function usePreloaderReady(): boolean {
  return useContext(PreloaderReadyContext);
}

interface LiquidGlassPreloaderProps {
  children: ReactNode;
}

function getInitialPhase(): PreloaderPhase {
  if (typeof window === 'undefined') return 'done';
  const prefersReducedMotion =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  return shouldSkipPreloader({
    search: window.location.search,
    prefersReducedMotion,
  })
    ? 'done'
    : 'active';
}

export function LiquidGlassPreloader({ children }: LiquidGlassPreloaderProps) {
  const [phase, setPhase] = useState<PreloaderPhase>(getInitialPhase);
  const [logoMarkup, setLogoMarkup] = useState<string>(FALLBACK_LOGO_URL);
  const [logoReady, setLogoReady] = useState<boolean>(false);
  const svgWrapRef = useRef<HTMLDivElement>(null);
  const fadeTimerRef = useRef<number | null>(null);
  const unmountTimerRef = useRef<number | null>(null);

  const clearTimers = useCallback(() => {
    if (fadeTimerRef.current !== null) {
      window.clearTimeout(fadeTimerRef.current);
      fadeTimerRef.current = null;
    }
    if (unmountTimerRef.current !== null) {
      window.clearTimeout(unmountTimerRef.current);
      unmountTimerRef.current = null;
    }
  }, []);

  const beginFadeOut = useCallback(
    (delayMs = HOLD_BEFORE_FADE_MS) => {
      if (fadeTimerRef.current !== null || unmountTimerRef.current !== null) return;
      fadeTimerRef.current = window.setTimeout(() => {
        fadeTimerRef.current = null;
        setPhase((prev) => (prev === 'active' ? 'fading' : prev));
        unmountTimerRef.current = window.setTimeout(() => {
          unmountTimerRef.current = null;
          setPhase('done');
        }, FADE_DURATION_MS);
      }, delayMs);
    },
    []
  );

  const skipImmediately = useCallback(() => {
    clearTimers();
    setPhase('done');
  }, [clearTimers]);

  // Serialize the rendered RayyanMonogram SVG before paint so GlassIconReveal
  // receives the exact vector mark without building an unused fallback SDF.
  useLayoutEffect(() => {
    if (phase === 'done') return;
    const svgEl = svgWrapRef.current?.querySelector('svg');
    if (svgEl) {
      const raw = svgEl.outerHTML;
      if (isSvgMarkup(raw)) {
        setLogoMarkup(normalizeSvgForTexture(raw, 512, '#ffffff'));
      }
    }
    setLogoReady(true);
  }, [phase]);

  // Lock page scroll only while the full-screen overlay is active.
  useEffect(() => {
    if (phase !== 'active') return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [phase]);

  // Safety timeout so software renderers or throttled tabs never trap the user.
  useEffect(() => {
    if (phase !== 'active') return;
    const safetyTimer = window.setTimeout(() => {
      beginFadeOut(0);
    }, SAFETY_TIMEOUT_MS);
    return () => {
      window.clearTimeout(safetyTimer);
    };
  }, [phase, beginFadeOut]);

  useEffect(() => clearTimers, [clearTimers]);

  const overlay = computeOverlayState(phase);
  const contentReady = phase !== 'active';

  return (
    <PreloaderReadyContext.Provider value={contentReady}>
      {children}

      {overlay.visible && (
        <>
          <div
            ref={svgWrapRef}
            aria-hidden="true"
            className="fixed -left-[9999px] top-0 w-16 h-16 opacity-0 pointer-events-none select-none"
          >
            <RayyanMonogram className="w-16 h-16" />
          </div>

          <div
            data-testid="liquid-glass-preloader"
            data-phase={phase}
            aria-label="Portfolio loading reveal"
            className="fixed inset-0 z-[9999] bg-[#f5f5f5] flex items-center justify-center select-none"
            style={{
              opacity: overlay.opacity,
              pointerEvents: overlay.pointerEvents,
              transition: `opacity ${FADE_DURATION_MS}ms cubic-bezier(0.16, 1, 0.3, 1)`,
            }}
          >
            {logoReady && (
              <GlassIconReveal
                logo={logoMarkup}
                label="Muhammad Rayyan Rao"
                look="light"
                loop={false}
                background="#f5f5f5"
                logoColor="#0022ff"
                onComplete={() => beginFadeOut(HOLD_BEFORE_FADE_MS)}
                onFallback={skipImmediately}
                className="w-full h-full cursor-default"
                style={{ pointerEvents: 'none' }}
              />
            )}
          </div>
        </>
      )}
    </PreloaderReadyContext.Provider>
  );
}
