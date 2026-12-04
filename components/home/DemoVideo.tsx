'use client';

import { useEffect, useRef, useState } from 'react';
import { BASE_PATH } from '@/app/site';

type Poster = { avif: string; webp: string; sizes: string };

/**
 * The 28 s demo, muted and looping. The poster is a responsive <picture> over the video (the LCP
 * image; a video poster can't pick a width or format); it hides once the video plays. The video
 * loads only after hydration and starts by itself unless the visitor prefers reduced motion.
 */
export default function DemoVideo({ poster, label, play, pause }: { poster: Poster; label: string; play: string; pause: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) ref.current?.play().catch(() => {});
  }, []);

  function toggle() {
    const v = ref.current;
    if (!v) return;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  }

  return (
    <figure className="demo">
      <video
        ref={ref}
        width={1280}
        height={720}
        muted
        loop
        playsInline
        preload="none"
        aria-label={label}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      >
        <source src={`${BASE_PATH}/assets/demo.mp4`} type="video/mp4" />
      </video>
      <picture className="demo-poster" hidden={playing}>
        <source type="image/avif" srcSet={poster.avif} sizes={poster.sizes} />
        <img src={`${BASE_PATH}/assets/demo-poster-1280.webp`} srcSet={poster.webp} sizes={poster.sizes} width={1280} height={720} alt="" fetchPriority="high" />
      </picture>
      <button type="button" className="demo-toggle" onClick={toggle} aria-label={playing ? pause : play}>
        <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
          {playing ? (
            <path d="M4 3h3v10H4zM9 3h3v10H9z" fill="currentColor" />
          ) : (
            <path d="M4 2.5v11l9-5.5z" fill="currentColor" />
          )}
        </svg>
      </button>
    </figure>
  );
}
