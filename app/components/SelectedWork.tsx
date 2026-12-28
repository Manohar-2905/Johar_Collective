"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type RefObject } from "react";

const stories = [
  { title: "Field test", theme: "Lifestyle", video: "outdoors" },
  { title: "Menu launch", theme: "Dining", video: "market", panel: "left" },
  { title: "Launch teaser", theme: "Lifestyle", video: "art" },
  { title: "Camera demo", theme: "Tech", video: "outdoors", panel: "right" },
  { title: "First taste", theme: "Dining", video: "market" },
  { title: "New collection", theme: "Fashion", video: "art", panel: "center" },
];

// Keep one extra card outside each edge for the entrance and exit.
const slots = [0, 1, 2, 3, 4, 5, 6, 7];
const feature = 4;
// Repeated stories need distinct keys while entering and exiting.
const cycle = stories.length * Math.ceil(slots.length / stories.length);

const previewSeconds = 2;

// The active card takes the full peak width. Share the remaining space
// proportionally so all visible cards still fit on one baseline.
function reelLayout(weights: number[], peak: number, active: number) {
  const first = slots.length - 1 - weights.length;
  const selected = active >= first && active <= 6 ? active : feature;
  const total = weights.reduce((sum, weight) => sum + weight, 0);
  const scale = (100 - peak) / (total - weights[selected - first]);
  let start = 0;
  return slots.map(slot => {
    if (slot < first) return { left: (slot - first) * weights[0], width: weights[0] };
    if (slot > 6) return { left: 100, width: weights[weights.length - 1] };
    const width = slot === selected ? peak : weights[slot - first] * scale;
    const left = start;
    start += width;
    return { left, width };
  });
}

const layouts = slots.map(active => {
  const desktop = reelLayout([11, 14, 17, 19, 19, 15], 24, active);
  const compact = reelLayout([9, 15, 20, 20, 14], 42, active);
  return slots.map(slot => ({
    "--start": desktop[slot].left + "%",
    "--size": desktop[slot].width + "%",
    "--compact-start": compact[slot].left + "%",
    "--compact-size": compact[slot].width + "%",
  } as CSSProperties));
});

type ReelPlayerProps = {
  src: string;
  story: string;
  playing: boolean;
  hovered: boolean;
  bookmarks: RefObject<Map<string, number>>;
  advance: (direction: number) => void;
  setPaused: (paused: boolean) => void;
};

function ReelPlayer({ src, story, playing, hovered, bookmarks, advance, setPaused }: ReelPlayerProps) {
  const autoElapsed = useRef(0);
  const player = useRef<HTMLVideoElement>(null);
  const fill = useRef<HTMLSpanElement>(null);

  // React runs layout cleanups before starting the next player, even if
  // the pointer moves across multiple cards within a single frame.
  useLayoutEffect(() => {
    const video = player.current!;
    const bar = fill.current!;
    if (!playing) return;

    const positions = bookmarks.current;
    let resumeTimer: number | undefined;
    let frame = 0;
    let disposed = false;
    let startedAt: number | undefined;
    let finished = false;

    // Only count time actually played. Seeking back to a hover bookmark,
    // buffering and waiting for a slide must not use up the autoplay budget.
    function elapsed() {
      return startedAt === undefined ? 0 : Math.max(0, video.currentTime - startedAt);
    }
    function finish() {
      if (disposed || finished || hovered) return;
      finished = true;
      advance(1);
    }
    function updateProgress() {
      if (Number.isFinite(video.duration) && video.duration > 0) {
        bar.style.transform = `scaleX(${video.currentTime / video.duration})`;
      }
    }
    function sync() {
      updateProgress();
      if (!hovered && autoElapsed.current + elapsed() >= previewSeconds) {
        finish();
        return;
      }
      frame = requestAnimationFrame(sync);
    }

    async function start() {
      if (!hovered) {
        const moves = video.closest("figure")!.getAnimations().filter(
          animation => animation instanceof CSSTransition && animation.transitionProperty === "width",
        );
        await Promise.allSettled(moves.map(animation => animation.finished));
        if (disposed) return;
      }
      video.muted = true;
      const saved = positions.get(story);
      if (hovered && saved !== undefined) video.currentTime = saved;
      startedAt = video.currentTime;
      updateProgress();
      try {
        await video.play();
        if (!disposed) sync();
      } catch {
        if (!disposed) setPaused(true);
      }
    }
    video.addEventListener("ended", finish);
    // Crossing the gutter between cards shouldn't briefly restart autoplay.
    if (!hovered && autoElapsed.current > 0) {
      resumeTimer = window.setTimeout(start, 100);
    } else {
      void start();
    }
    return () => {
      disposed = true;
      window.clearTimeout(resumeTimer);
      cancelAnimationFrame(frame);
      video.removeEventListener("ended", finish);
      video.pause();
      if (hovered) {
        if (video.readyState >= 1 && !video.seeking) positions.set(story, video.currentTime);
      } else {
        autoElapsed.current += elapsed();
      }
      updateProgress();
    };
  }, [advance, bookmarks, hovered, playing, setPaused, story]);

  return (
    <>
      <video ref={player} muted playsInline preload="none" aria-hidden="true"
        src={src} onPlaying={event => event.currentTarget.classList.add("is-playing")}
        loop={hovered} />
      <div className="reel-progress" aria-hidden="true"><span ref={fill} /></div>
    </>
  );
}

export function SelectedWork() {
  const track = useRef<HTMLDivElement>(null);
  // Different cards can share the same video file and still resume independently.
  const bookmarks = useRef(new Map<string, number>());
  const swipeStart = useRef<{ x: number; y: number } | null>(null);
  const [preview, setPreview] = useState<number | null>(null);
  const [offset, setOffset] = useState(0);
  const [autoPaused, setPaused] = useState(true);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPaused(preference.matches);
    update();
    preference.addEventListener("change", update);
    let inView = false;
    const sync = () => setVisible(inView && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.intersectionRatio >= .25;
      sync();
    }, { threshold: .25 });
    observer.observe(track.current!);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      preference.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  const advance = useCallback((direction: number) => {
    setPreview(null);
    setOffset(previous => (previous - direction + cycle) % cycle);
  }, []);

  return (
    <section id="work" aria-labelledby="work-heading" className="work-runway">
      <div className="work-section">
        <div className="work-heading" data-reveal>
          <div>
            <h2 id="work-heading">Campaign concepts</h2>
            <p>Partner with creators your customers already follow. Launch a product, promote an offer or drive store visits.</p>
          </div>
          <div className="work-controls">
            <dl className="work-stats">
              <div><dt>Reels</dt><dd>{new Set(stories.map(story => story.video)).size}</dd></div>
              <div><dt>Photo posts</dt><dd>{stories.filter(story => story.panel).length}</dd></div>
              <div><dt>Industries</dt><dd>{new Set(stories.map(story => story.theme)).size}</dd></div>
            </dl>
            <div className="work-playback">
              <button type="button" className="work-toggle" aria-label="Previous reel" onClick={() => advance(-1)}>←</button>
              <button type="button" className="work-toggle" onClick={() => setPaused(!autoPaused)}>
                <span aria-hidden="true" className={autoPaused ? "play-symbol" : "pause-symbol"} />
                <span className="toggle-label">{autoPaused ? "Start autoplay" : "Pause autoplay"}</span>
              </button>
              <button type="button" className="work-toggle" aria-label="Next reel" onClick={() => advance(1)}>→</button>
            </div>
          </div>
        </div>
        <div className="work-window">
          <div className="work-track" ref={track} data-preview={preview !== null}
            onTouchStart={({ touches }) => {
              swipeStart.current = touches.length === 1 ? { x: touches[0].clientX, y: touches[0].clientY } : null;
            }}
            onTouchEnd={({ changedTouches }) => {
              const start = swipeStart.current;
              swipeStart.current = null;
              if (!start) return;
              const dx = changedTouches[0].clientX - start.x;
              const dy = changedTouches[0].clientY - start.y;
              if (Math.abs(dx) > Math.max(40, Math.abs(dy))) advance(Math.sign(dx));
            }}
          >
            {slots.map(slot => {
              const key = (offset + slot) % cycle;
              const { video, panel, theme, title } = stories[key % stories.length];
              const featured = slot === feature;
              const active = slot === (preview ?? feature);
              return (
                <figure key={key} className="work-reel" data-slot={slot} data-active={active}
                  style={layouts[preview ?? feature][slot]}
                  onPointerEnter={event => {
                    if (event.pointerType === "mouse") setPreview(slot);
                  }}
                  onPointerLeave={() => setPreview(current => current === slot ? null : current)}
                  onPointerCancel={() => setPreview(null)}
                  aria-hidden={slot === 0 || slot === slots.length - 1}>
                  {panel ? (
                    <div className="work-photo" style={{ backgroundPosition: panel }} />
                  ) : (
                    <div className="reel-cover" style={{ backgroundImage: `url(/reels/${video}.webp)` }} />
                  )}
                  {(featured || active) && <ReelPlayer src={`/reels/${video}.webm`}
                    story={title} bookmarks={bookmarks} hovered={preview === slot}
                    playing={active && visible && (preview !== null || !autoPaused)} advance={advance} setPaused={setPaused} />}
                  <figcaption>
                    <small>{theme}</small>
                    <strong>{title}</strong>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
