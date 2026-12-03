import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';

/** Gap between belt items in px. Mirrors the `gap-6` used by the flex tracks. */
const GAP = 24;

/** Upper bound on how many times the data set is repeated, to keep the DOM light. */
const MAX_COPIES = 12;

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

/** Whole repetitions to remove so the offset lands in (-period, 0]. A positive
 *  offset would expose empty space to the left of the repeated track. */
const lapsFromOffset = (offset: number, period: number) => Math.ceil(offset / period);

const usePrefersReducedMotion = () => {
  const [reduced, setReduced] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setReduced(query.matches);
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  return reduced;
};

interface BeltMetrics {
  /** Width of the visible belt window */
  viewport: number;
  /** Width of one full repetition of the data set, including the gap after it */
  period: number;
  /** Width of one item plus the gap — the distance a single arrow press nudges */
  step: number;
}

export interface BeltItemState {
  /** True for items in a repeated (aria-hidden, non-focusable) set */
  isCopy: boolean;
  /** Position of the item inside the original data array */
  index: number;
}

export interface BeltCarouselProps<T> {
  items: T[];
  /** Accessible name for the carousel region */
  label: string;
  /** Singular noun used by the previous/next controls, e.g. "achievement" */
  itemLabel: string;
  getKey: (item: T) => string;
  renderItem: (item: T, state: BeltItemState) => React.ReactNode;
  /** Auto-scroll speed in px per second */
  speed?: number;
  /** Travel direction of the cards */
  direction?: 'left' | 'right';
  /** Show the previous/next buttons next to the playback button */
  showArrows?: boolean;
  /** Width utilities for the soft edge masks, e.g. "w-10" */
  fadeClass?: string;
  className?: string;
}

const CONTROL_BASE =
  'inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-outline-variant transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background';

const ARROW_CLASS = `${CONTROL_BASE} bg-surface-container-low text-on-surface hover:border-primary hover:text-primary`;

const PLAYBACK_CLASS = `${CONTROL_BASE} bg-primary-container text-cream hover:border-primary hover:bg-burgundy-light hover:text-cream`;

/**
 * Conveyor belt for cards or proof images.
 *
 * The data set is repeated into one long flex track, and a CSS `translateX`
 * keyframe moves the track exactly one repetition before restarting. Because
 * the track is periodic, that restart is invisible, so the loop is seamless
 * while the animation itself runs on the compositor. Nothing inside the
 * animation touches layout.
 */
export function BeltCarousel<T>({
  items,
  label,
  itemLabel,
  getKey,
  renderItem,
  speed = 35,
  direction = 'left',
  showArrows = true,
  fadeClass = 'w-10 md:w-14',
  className = '',
}: BeltCarouselProps<T>) {
  const count = items.length;
  const reducedMotion = usePrefersReducedMotion();

  const [metrics, setMetrics] = useState<BeltMetrics>({ viewport: 0, period: 0, step: 0 });
  // null = follow the motion preference; true/false = explicit viewer choice
  const [playing, setPlaying] = useState<boolean | null>(null);
  // Extra offset applied by the arrows on top of the running animation
  const [offset, setOffset] = useState(0);
  // Suppresses the transition while the offset is rebased by a whole period
  const [isRebasing, setIsRebasing] = useState(false);
  // Keyboard focus inside the belt holds the cards in place
  const [focusPaused, setFocusPaused] = useState(false);
  // Pause off-screen via IntersectionObserver to save CPU/battery
  const [inView, setInView] = useState(true);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const isPlaying = playing ?? !reducedMotion;
  const { viewport, period, step } = metrics;
  const metricsRef = useRef(metrics);
  metricsRef.current = metrics;
  const offsetRef = useRef(offset);
  offsetRef.current = offset;

  const measure = useCallback(() => {
    const viewportEl = viewportRef.current;
    const track = trackRef.current;
    if (!viewportEl || !track) return;

    const groups = track.querySelectorAll<HTMLElement>('[data-belt-group]');
    const firstItem = track.querySelector<HTMLElement>('[data-belt-item]');
    if (groups.length < 2 || !firstItem) return;

    // Both groups share the track transform, so the difference is the exact
    // layout width of one repetition, independent of the animation position.
    const periodWidth = groups[1].getBoundingClientRect().left - groups[0].getBoundingClientRect().left;
    const stepWidth = firstItem.getBoundingClientRect().width + GAP;
    const viewportWidth = viewportEl.clientWidth;

    setMetrics((previous) =>
      Math.abs(previous.viewport - viewportWidth) < 0.5 &&
      Math.abs(previous.period - periodWidth) < 0.5 &&
      Math.abs(previous.step - stepWidth) < 0.5
        ? previous
        : { viewport: viewportWidth, period: periodWidth, step: stepWidth },
    );
  }, []);

  useLayoutEffect(() => {
    measure();
    const viewportEl = viewportRef.current;
    if (!viewportEl) return;
    const observer = new ResizeObserver(measure);
    observer.observe(viewportEl);
    return () => observer.disconnect();
  }, [measure, count]);

  // Repeat the set until the track is at least twice the window wide and there
  // is still a full set left after a one-card nudge near the wrap point.
  const copies =
    period > 0 && step > 0
      ? clamp(
          Math.max(
            2,
            Math.ceil((2 * viewport) / period),
            Math.ceil(1 + (viewport + step + GAP) / period),
          ),
          2,
          MAX_COPIES,
        )
      : 3;

  const duration = period > 0 ? period / (speed > 0 ? speed : 35) : 40;

  const trackStyle = {
    '--belt-distance': `${period}px`,
    '--belt-duration': `${duration}s`,
  } as React.CSSProperties;

  const nudge = useCallback(
    (directionStep: 1 | -1) => {
      const { step: stepWidth } = metricsRef.current;
      if (stepWidth <= 0) return;
      const travel = direction === 'right' ? -1 : 1;
      setOffset((previous) => previous - directionStep * stepWidth * travel);
    },
    [direction],
  );

  const handleShiftEnd = (event: React.TransitionEvent<HTMLDivElement>) => {
    if (event.target !== event.currentTarget || event.propertyName !== 'transform') return;
    const { period: periodWidth } = metricsRef.current;
    if (periodWidth <= 0) return;

    // Moving the offset by a whole period looks identical, so the arrows can
    // keep stepping forever without running out of repeated cards.
    const laps = lapsFromOffset(offsetRef.current, periodWidth);
    if (laps === 0) return;
    setIsRebasing(true);
    setOffset(offsetRef.current - laps * periodWidth);
  };

  // Hand the transform transition back once the rebased offset has been painted.
  useEffect(() => {
    if (!isRebasing) return;
    let inner = 0;
    const outer = requestAnimationFrame(() => {
      inner = requestAnimationFrame(() => setIsRebasing(false));
    });
    return () => {
      cancelAnimationFrame(outer);
      cancelAnimationFrame(inner);
    };
  }, [isRebasing]);

  // A resize can change the repetition width underneath a nudged offset.
  useEffect(() => {
    if (period <= 0) return;
    const laps = lapsFromOffset(offsetRef.current, period);
    if (laps === 0) return;
    setIsRebasing(true);
    setOffset(offsetRef.current - laps * period);
  }, [period]);

  // Safety net: `transitionend` does not fire while the tab is suspended, so a
  // nudge that never completed would leave the offset drifting out of range.
  useEffect(() => {
    if (period <= 0 || isRebasing) return;
    const timer = window.setTimeout(() => {
      const laps = lapsFromOffset(offsetRef.current, period);
      if (laps === 0) return;
      setIsRebasing(true);
      setOffset(offsetRef.current - laps * period);
    }, 700);
    return () => window.clearTimeout(timer);
  }, [offset, period, isRebasing]);

  const handleFocusIn = (event: React.FocusEvent<HTMLDivElement>) => {
    // The controls stay usable, so their focus never pauses the belt.
    if ((event.target as HTMLElement).closest('[data-belt-control]')) return;
    setFocusPaused(true);
  };

  const handleFocusOut = (event: React.FocusEvent<HTMLDivElement>) => {
    if ((event.target as HTMLElement).closest('[data-belt-control]')) return;
    setFocusPaused(false);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      nudge(1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      nudge(-1);
    }
  };

  if (count === 0) return null;

  const paused = !isPlaying || focusPaused || !inView;
  const previousLabel = `Previous ${itemLabel}`;
  const nextLabel = `Next ${itemLabel}`;

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    const touch = event.touches[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    const touch = event.changedTouches[0];
    if (!start || !touch) return;
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
      nudge(dx < 0 ? 1 : -1);
    }
  };

  return (
    <div className={`belt-shell ${className}`} onFocusCapture={handleFocusIn} onBlurCapture={handleFocusOut}>
      <div className="mb-6 flex items-center justify-end gap-3">
        {showArrows && (
          <button
            type="button"
            data-belt-control
            onClick={() => nudge(-1)}
            aria-label={previousLabel}
            className={ARROW_CLASS}
          >
            <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
              chevron_left
            </span>
          </button>
        )}
        <button
          type="button"
          data-belt-control
          onClick={() => setPlaying(!isPlaying)}
          aria-label={`${isPlaying ? 'Pause' : 'Play'} automatic scrolling (${label})`}
          className={PLAYBACK_CLASS}
        >
          <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
            {isPlaying ? 'pause' : 'play_arrow'}
          </span>
        </button>
        {showArrows && (
          <button
            type="button"
            data-belt-control
            onClick={() => nudge(1)}
            aria-label={nextLabel}
            className={ARROW_CLASS}
          >
            <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
              chevron_right
            </span>
          </button>
        )}
      </div>

      <div
        ref={viewportRef}
        className="belt-viewport relative overflow-hidden rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"
        role="region"
        aria-roledescription="carousel"
        aria-label={label}
        tabIndex={0}
        onKeyDown={handleKeyDown}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div
          className="belt-shift"
          style={{
            transform: `translate3d(${offset}px, 0, 0)`,
            transition: isRebasing ? 'none' : 'transform 340ms cubic-bezier(0.22, 0.61, 0.36, 1)',
          }}
          onTransitionEnd={handleShiftEnd}
        >
          <div
            ref={trackRef}
            className="belt-track flex w-max items-stretch gap-6"
            data-direction={direction}
            data-paused={paused ? 'true' : 'false'}
            style={trackStyle}
          >
            {Array.from({ length: copies }, (_, copy) => (
              <div
                key={`set-${copy}`}
                data-belt-group
                aria-hidden={copy > 0 ? true : undefined}
                className="flex shrink-0 items-stretch gap-6"
              >
                {items.map((item, index) => (
                  <div key={getKey(item)} data-belt-item className="flex shrink-0">
                    {renderItem(item, { isCopy: copy > 0, index })}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-y-0 left-0 z-10 bg-gradient-to-r from-background to-transparent ${fadeClass}`}
        />
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-y-0 right-0 z-10 bg-gradient-to-l from-background to-transparent ${fadeClass}`}
        />
      </div>
    </div>
  );
}
