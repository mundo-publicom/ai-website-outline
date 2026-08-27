"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { asset, cn } from "@/lib/utils";

export type HeroSlide = {
  /** Encoded from public/hero: 1280×720, silent, ~8s, H.264. */
  src: string;
  poster: string;
  /** The kind of business on screen — labels the indicator button. */
  label: string;
};

/** How long a clip holds before the crossfade to the next one begins. */
export const SLIDE_MS = 7000;
const FADE_MS = 1100;

/**
 * `null` until the media query has been read on the client. The distinction
 * matters here in a way it doesn't for a CSS transition: everything downstream
 * of this decides whether to *download* several megabytes of video, so it has
 * to hold off rather than guess "no" for one render and fetch anyway.
 */
function usePrefersReducedMotion(): boolean | null {
  const [reduced, setReduced] = useState<boolean | null>(null);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  return reduced;
}

/**
 * Owns which slide is showing. The hero holds this rather than the background
 * component so the indicators below the fold can read and set the same index.
 *
 * `previous` is tracked alongside because the outgoing clip is still on screen
 * for the length of the crossfade — and because on the very first slide there
 * is no outgoing clip, which is what keeps the initial load from prefetching
 * backwards into a slide nobody will see for another half a minute.
 */
export function useHeroSlideshow(count: number) {
  const [{ index, previous }, setSlide] = useState<{
    index: number;
    previous: number | null;
  }>({ index: 0, previous: null });
  const [hidden, setHidden] = useState(false);
  const reduced = usePrefersReducedMotion();

  const goTo = useCallback((next: number) => {
    setSlide((current) =>
      current.index === next ? current : { index: next, previous: current.index },
    );
  }, []);

  // A hero cycling in a background tab is pure waste — and the browser
  // throttles the timer anyway, so slides would pile up out of step.
  useEffect(() => {
    const sync = () => setHidden(document.hidden);
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => document.removeEventListener("visibilitychange", sync);
  }, []);

  const playing = reduced === false && !hidden;

  useEffect(() => {
    if (!playing) return;
    const id = window.setTimeout(() => goTo((index + 1) % count), SLIDE_MS);
    return () => window.clearTimeout(id);
  }, [index, count, playing, goTo]);

  return { index, previous, goTo, playing, reduced };
}

/**
 * The full-bleed video wall behind the hero copy. Slides crossfade over a
 * still, slow push-in; only the clip on screen is ever playing.
 */
export function HeroSlideshow({
  slides,
  index,
  previous,
  reduced,
  className,
}: {
  slides: HeroSlide[];
  index: number;
  previous: number | null;
  reduced: boolean | null;
  className?: string;
}) {
  const videos = useRef<(HTMLVideoElement | null)[]>([]);

  /*
    At most three clips hold a `src`: the one on screen, the one after it —
    armed a full hold early so it has time to buffer — and the one before it,
    still fading out, which would snap back to its first frame mid-crossfade if
    we took its source away. The rest fall back to their poster, so the hero
    paints against ~60 KB of image rather than 3 MB of video, and only one
    decoder is ever doing real work.
  */
  const armed = (i: number) =>
    reduced === false &&
    (i === index || i === (index + 1) % slides.length || i === previous);

  useEffect(() => {
    if (reduced !== false) return;
    videos.current.forEach((video, i) => {
      if (!video) return;
      if (i !== index) {
        video.pause();
        return;
      }
      // Restart so every pass through the carousel opens on the same frame as
      // the poster. Autoplay can still be refused (data saver, say) — the
      // poster stays up in that case, which is a perfectly good fallback.
      video.currentTime = 0;
      void video.play().catch(() => {});
    });
  }, [index, reduced]);

  return (
    <div
      aria-hidden
      className={cn("absolute inset-0 overflow-hidden bg-[#0d121c]", className)}
    >
      {slides.map((slide, i) => {
        const active = i === index;
        return (
          <div
            key={slide.src}
            className="absolute inset-0 transition-opacity ease-linear"
            style={{ opacity: active ? 1 : 0, transitionDuration: `${FADE_MS}ms` }}
          >
            <video
              ref={(node) => {
                videos.current[i] = node;
              }}
              src={armed(i) ? asset(slide.src) : undefined}
              poster={asset(slide.poster)}
              muted
              loop
              playsInline
              preload="auto"
              tabIndex={-1}
              className="size-full object-cover ease-linear"
              style={
                reduced !== false
                  ? undefined
                  : {
                      // The push-in runs for the whole time the clip is up, so
                      // it never reaches a speed you can consciously see.
                      transitionProperty: "transform",
                      transitionDuration: `${SLIDE_MS + FADE_MS}ms`,
                      transform: active ? "scale(1)" : "scale(1.07)",
                    }
              }
            />
          </div>
        );
      })}

      {/*
        Two passes, because one flat scrim can't do both jobs: an even wash so
        the body copy holds up over any frame, and a heavier top and bottom so
        the header and the section seam below stay legible.
      */}
      <div className="absolute inset-0 bg-[#0d121c]/55" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0d121c]/75 via-[#0d121c]/10 to-[#0d121c]/80" />
    </div>
  );
}

/** The clickable progress rail that says how many clips there are and where we are. */
export function SlideshowIndicators({
  slides,
  index,
  onSelect,
  playing,
  className,
}: {
  slides: HeroSlide[];
  index: number;
  onSelect: (index: number) => void;
  playing: boolean;
  className?: string;
}) {
  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      {slides.map((slide, i) => {
        const active = i === index;
        return (
          <button
            key={slide.src}
            type="button"
            onClick={() => onSelect(i)}
            aria-label={`Show ${slide.label}`}
            aria-current={active}
            className="group/slide py-2 focus-visible:outline-none"
          >
            <span
              className={cn(
                "block h-0.5 overflow-hidden rounded-full bg-white/25 transition-[width,background-color] duration-500",
                "group-hover/slide:bg-white/45 group-focus-visible/slide:ring-2 group-focus-visible/slide:ring-white/70 group-focus-visible/slide:ring-offset-2 group-focus-visible/slide:ring-offset-transparent",
                active ? "w-10" : "w-5",
              )}
            >
              {active ? (
                <span
                  // Remounted on every change of slide so the fill restarts.
                  key={index}
                  className={cn(
                    "block h-full w-full origin-left bg-white",
                    playing ? "animate-hero-progress" : "",
                  )}
                />
              ) : null}
            </span>
          </button>
        );
      })}
    </div>
  );
}
