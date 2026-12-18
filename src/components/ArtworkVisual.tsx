import type { ExplorationItem, JournalEntry } from '@/src/data/portfolioData';

export function JournalThumbnail({ motif }: { motif: JournalEntry['motif'] }) {
  return (
    <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#f5f5f5] border border-[#111111]/10 flex items-center justify-center shrink-0 overflow-hidden relative">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-60"
        style={{
          background:
            'radial-gradient(circle at 30% 30%, rgba(0, 34, 255, 0.08), transparent 70%)',
        }}
      />
      {motif === 'wave' && (
        <svg viewBox="0 0 48 48" className="w-8 h-8 relative z-10" fill="none">
          <path
            d="M6 26C12 16 18 36 24 24C30 12 36 32 42 22"
            stroke="#0022ff"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M6 32C12 22 18 42 24 30C30 18 36 38 42 28"
            stroke="#111111"
            strokeOpacity="0.45"
            strokeWidth="1"
            strokeLinecap="round"
          />
        </svg>
      )}
      {motif === 'grid' && (
        <svg viewBox="0 0 48 48" className="w-8 h-8 relative z-10" fill="none">
          <rect x="10" y="10" width="12" height="28" stroke="#111111" strokeOpacity="0.65" strokeWidth="1.2" />
          <rect x="26" y="10" width="12" height="12" stroke="#0022ff" strokeWidth="1.5" />
          <rect x="26" y="26" width="12" height="12" stroke="#111111" strokeOpacity="0.35" strokeWidth="1.2" />
        </svg>
      )}
      {motif === 'aperture' && (
        <svg viewBox="0 0 48 48" className="w-8 h-8 relative z-10" fill="none">
          <circle cx="24" cy="24" r="13" stroke="#111111" strokeOpacity="0.45" strokeWidth="1.2" />
          <circle cx="24" cy="24" r="6" stroke="#0022ff" strokeWidth="1.5" />
          <line x1="24" y1="6" x2="24" y2="14" stroke="#111111" strokeOpacity="0.5" strokeWidth="1.2" />
          <line x1="24" y1="34" x2="24" y2="42" stroke="#111111" strokeOpacity="0.5" strokeWidth="1.2" />
        </svg>
      )}
      {motif === 'monolith' && (
        <svg viewBox="0 0 48 48" className="w-8 h-8 relative z-10" fill="none">
          <rect x="17" y="9" width="14" height="30" rx="1" fill="#0022ff" fillOpacity="0.1" stroke="#0022ff" strokeWidth="1.4" />
          <line x1="10" y1="39" x2="38" y2="39" stroke="#111111" strokeOpacity="0.4" strokeWidth="1.2" />
        </svg>
      )}
    </div>
  );
}

export function ExplorationVectorArt({
  motif,
}: {
  motif: NonNullable<ExplorationItem['svgMotif']>;
}) {
  return (
    <div className="w-full h-full bg-[#efefef] relative flex items-center justify-center overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-80"
        style={{
          background:
            'radial-gradient(circle at 50% 42%, rgba(0, 34, 255, 0.06), rgba(245, 245, 245, 0.96) 74%)',
        }}
      />
      {motif === 'orbital' && (
        <svg viewBox="0 0 320 320" className="w-full h-full relative z-10" fill="none">
          <circle cx="160" cy="160" r="108" stroke="#111111" strokeOpacity="0.16" strokeWidth="1" />
          <circle cx="160" cy="160" r="82" stroke="#0022ff" strokeOpacity="0.55" strokeWidth="1.5" strokeDasharray="6 6" />
          <circle cx="160" cy="160" r="52" stroke="#111111" strokeOpacity="0.35" strokeWidth="1.2" />
          <circle cx="160" cy="160" r="14" fill="#0022ff" fillOpacity="0.16" stroke="#0022ff" strokeWidth="1.5" />
          <ellipse cx="160" cy="160" rx="124" ry="38" transform="rotate(-24 160 160)" stroke="#0022ff" strokeOpacity="0.4" strokeWidth="1.2" />
        </svg>
      )}
      {motif === 'monolith-grid' && (
        <svg viewBox="0 0 320 320" className="w-full h-full relative z-10" fill="none">
          {[56, 108, 160, 212, 264].map((x) => (
            <line key={`v-${x}`} x1={x} y1="40" x2={x} y2="280" stroke="#111111" strokeOpacity="0.12" strokeWidth="1" />
          ))}
          {[56, 108, 160, 212, 264].map((y) => (
            <line key={`h-${y}`} x1="40" y1={y} x2="280" y2={y} stroke="#111111" strokeOpacity="0.12" strokeWidth="1" />
          ))}
          <rect x="76" y="76" width="76" height="168" fill="#ffffff" fillOpacity="0.8" stroke="#111111" strokeOpacity="0.32" strokeWidth="1.2" />
          <rect x="168" y="76" width="76" height="76" fill="#0022ff" fillOpacity="0.1" stroke="#0022ff" strokeWidth="1.5" />
          <rect x="168" y="168" width="76" height="76" fill="#e5e5e5" fillOpacity="0.65" stroke="#111111" strokeOpacity="0.22" strokeWidth="1.2" />
        </svg>
      )}
      {motif === 'isometric-frame' && (
        <svg viewBox="0 0 320 320" className="w-full h-full relative z-10" fill="none">
          <polygon points="160,52 252,106 252,214 160,268 68,214 68,106" stroke="#111111" strokeOpacity="0.28" strokeWidth="1.2" />
          <polygon points="160,82 224,120 224,200 160,238 96,200 96,120" stroke="#0022ff" strokeOpacity="0.7" strokeWidth="1.5" />
          <line x1="160" y1="52" x2="160" y2="160" stroke="#0022ff" strokeOpacity="0.45" strokeWidth="1.2" />
          <line x1="252" y1="106" x2="160" y2="160" stroke="#111111" strokeOpacity="0.22" strokeWidth="1.2" />
          <line x1="68" y1="106" x2="160" y2="160" stroke="#111111" strokeOpacity="0.22" strokeWidth="1.2" />
          <line x1="160" y1="160" x2="160" y2="268" stroke="#0022ff" strokeOpacity="0.55" strokeWidth="1.5" />
        </svg>
      )}
      {motif === 'chromatic-arc' && (
        <svg viewBox="0 0 320 320" className="w-full h-full relative z-10" fill="none">
          <defs>
            <linearGradient id="chromaticGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0022ff" />
              <stop offset="100%" stopColor="#4b6bff" />
            </linearGradient>
          </defs>
          <path d="M56 232 A116 116 0 0 1 264 232" stroke="url(#chromaticGrad)" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M84 232 A86 86 0 0 1 236 232" stroke="#111111" strokeOpacity="0.4" strokeWidth="1.2" strokeLinecap="round" />
          <path d="M114 232 A52 52 0 0 1 206 232" stroke="#0022ff" strokeOpacity="0.6" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="48" y1="232" x2="272" y2="232" stroke="#111111" strokeOpacity="0.2" strokeWidth="1" />
        </svg>
      )}
    </div>
  );
}
