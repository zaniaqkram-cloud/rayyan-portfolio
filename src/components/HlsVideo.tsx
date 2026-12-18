import { useEffect, useRef, useState } from 'react';
import Hls from 'hls.js';

interface HlsVideoProps {
  src: string;
  className?: string;
  flipped?: boolean;
}

export function HlsVideo({ src, className = '', flipped = false }: HlsVideoProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [hasVideoError, setHasVideoError] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let hls: Hls | null = null;

    if (Hls.isSupported()) {
      hls = new Hls({
        enableWorker: true,
        lowLatencyMode: false,
      });
      hls.loadSource(src);
      hls.attachMedia(video);
      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        video.play().catch(() => {
          // Autoplay may be deferred by browser policy; keep silent fallback
        });
      });
      hls.on(Hls.Events.ERROR, (_event, data) => {
        if (data.fatal) {
          setHasVideoError(true);
          hls?.destroy();
        }
      });
    } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = src;
      video.addEventListener('loadedmetadata', () => {
        video.play().catch(() => {});
      });
    } else {
      setHasVideoError(true);
    }

    return () => {
      if (hls) {
        hls.destroy();
      }
    };
  }, [src]);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
      {/* Subtle atmospheric fallback backdrop behind/when stream is unavailable */}
      <div
        className={`absolute inset-0 transition-opacity duration-700 ${
          hasVideoError ? 'opacity-100' : 'opacity-60'
        }`}
        style={{
          background:
            'radial-gradient(ellipse 75% 55% at 32% 45%, rgba(17, 17, 17, 0.045), rgba(245, 245, 245, 0.96) 72%)',
        }}
      />
      {!hasVideoError && (
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          aria-hidden="true"
          onError={() => setHasVideoError(true)}
          className={`absolute top-1/2 left-1/2 min-w-full min-h-full w-auto h-auto object-cover -translate-x-1/2 -translate-y-1/2 opacity-20 ${
            flipped ? 'scale-y-[-1]' : ''
          } ${className}`}
        />
      )}
    </div>
  );
}
