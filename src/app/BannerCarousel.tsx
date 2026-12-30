import { useCallback, useEffect, useRef, useState, type FocusEvent, type KeyboardEvent, type TouchEvent, type TransitionEvent } from 'react';
import { bannerSlides } from '../data/bannerSlides';

type TrackSlide = {
  key: string;
  slideIndex: number;
  isClone: boolean;
};

const lastSlideIndex = bannerSlides.length - 1;
const trackSlides: TrackSlide[] = [
  { key: 'clone-last', slideIndex: lastSlideIndex, isClone: true },
  ...bannerSlides.map((_, slideIndex) => ({ key: `slide-${slideIndex}`, slideIndex, isClone: false })),
  { key: 'clone-first', slideIndex: 0, isClone: true }
];

export function BannerCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [trackIndex, setTrackIndex] = useState(1);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isTeleporting, setIsTeleporting] = useState(false);
  const [isManuallyPaused, setIsManuallyPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [hasFocus, setHasFocus] = useState(false);
  const [isDocumentHidden, setIsDocumentHidden] = useState(() => document.visibilityState === 'hidden');
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() => (
    typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ));
  const touchStartX = useRef<number | null>(null);
  const teleportTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    if (typeof window.matchMedia !== 'function') return;
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePreference = () => setPrefersReducedMotion(mediaQuery.matches);
    mediaQuery.addEventListener('change', updatePreference);
    return () => mediaQuery.removeEventListener('change', updatePreference);
  }, []);

  useEffect(() => {
    const updateVisibility = () => setIsDocumentHidden(document.visibilityState === 'hidden');
    document.addEventListener('visibilitychange', updateVisibility);
    return () => document.removeEventListener('visibilitychange', updateVisibility);
  }, []);

  useEffect(() => {
    if (!prefersReducedMotion || !isAnimating) return;
    setTrackIndex(activeIndex + 1);
    setIsAnimating(false);
    setIsTeleporting(false);
  }, [activeIndex, isAnimating, prefersReducedMotion]);

  useEffect(() => () => {
    if (teleportTimer.current !== undefined) window.clearTimeout(teleportTimer.current);
  }, []);

  const moveBy = useCallback((direction: -1 | 1) => {
    if (isAnimating) return;
    const nextIndex = (activeIndex + direction + bannerSlides.length) % bannerSlides.length;
    setActiveIndex(nextIndex);
    if (prefersReducedMotion) {
      setTrackIndex(nextIndex + 1);
      return;
    }
    setIsAnimating(true);
    setTrackIndex(current => current + direction);
  }, [activeIndex, isAnimating, prefersReducedMotion]);

  const goToSlide = useCallback((index: number) => {
    if (isAnimating || index === activeIndex) return;
    setActiveIndex(index);
    setTrackIndex(index + 1);
    setIsAnimating(!prefersReducedMotion);
  }, [activeIndex, isAnimating, prefersReducedMotion]);

  const canAutoplay = !isManuallyPaused && !isHovered && !hasFocus && !isDocumentHidden && !prefersReducedMotion;

  useEffect(() => {
    if (!canAutoplay) return;
    const timer = window.setTimeout(() => moveBy(1), 6000);
    return () => window.clearTimeout(timer);
  }, [activeIndex, canAutoplay, moveBy]);

  function handleTransitionEnd(event: TransitionEvent<HTMLDivElement>) {
    if (event.target !== event.currentTarget || event.propertyName !== 'transform') return;
    setIsAnimating(false);
    if (trackIndex !== 0 && trackIndex !== bannerSlides.length + 1) return;

    setIsTeleporting(true);
    setTrackIndex(trackIndex === 0 ? bannerSlides.length : 1);
    teleportTimer.current = window.setTimeout(() => setIsTeleporting(false), 0);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      moveBy(1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      moveBy(-1);
    }
  }

  function handleBlur(event: FocusEvent<HTMLElement>) {
    if (!(event.relatedTarget instanceof Node) || !event.currentTarget.contains(event.relatedTarget)) {
      setHasFocus(false);
    }
  }

  function handleTouchStart(event: TouchEvent<HTMLDivElement>) {
    touchStartX.current = event.touches[0]?.clientX ?? null;
  }

  function handleTouchEnd(event: TouchEvent<HTMLDivElement>) {
    if (touchStartX.current === null) return;
    const touchEndX = event.changedTouches[0]?.clientX;
    const distance = touchStartX.current - (touchEndX ?? touchStartX.current);
    touchStartX.current = null;
    if (Math.abs(distance) > 45) moveBy(distance > 0 ? 1 : -1);
  }

  const slideWidth = 100 / trackSlides.length;

  return <section
    className={`banner-carousel${prefersReducedMotion ? ' banner-carousel--reduced-motion' : ''}`}
    aria-label="Product banners"
    aria-roledescription="carousel"
    tabIndex={0}
    onMouseEnter={() => setIsHovered(true)}
    onMouseLeave={() => setIsHovered(false)}
    onFocusCapture={() => setHasFocus(true)}
    onBlurCapture={handleBlur}
    onKeyDown={handleKeyDown}
  >
    <div className="banner-carousel__viewport" onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
      <div
        className={`banner-carousel__track${isTeleporting ? ' banner-carousel__track--teleporting' : ''}`}
        style={{
          width: `${trackSlides.length * 100}%`,
          transform: `translateX(-${trackIndex * slideWidth}%)`
        }}
        onTransitionEnd={handleTransitionEnd}
      >
        {trackSlides.map(({ key, slideIndex, isClone }) => {
          const slide = bannerSlides[slideIndex];
          const isCurrent = !isClone && slideIndex === activeIndex;
          const slideLabel = `${slide.brand ? `${slide.brand} ` : ''}${slide.title}`;
          return <div
            key={key}
            className={`banner-carousel__slide${slide.layout === 'full-width' ? ' banner-carousel__slide--full-width' : ''}`}
            role="group"
            aria-roledescription="slide"
            aria-label={`Slide ${slideIndex + 1} of ${bannerSlides.length}: ${slideLabel}`}
            aria-hidden={!isCurrent}
            tabIndex={isCurrent ? 0 : -1}
            style={{ flex: `0 0 ${slideWidth}%` }}
          >
            <div className="banner-carousel__image-frame">
              <img
                src={slide.image}
                alt={slide.alt}
                width="1920"
                height="640"
                loading={!isClone && slideIndex === 0 ? 'eager' : 'lazy'}
                draggable={false}
              />
            </div>
            <div className="banner-carousel__mobile-copy sr-only">
              {slide.brand && <span className="banner-carousel__brand">{slide.brand}</span>}
              <h2>{slide.title}</h2>
              <p>{slide.description}</p>
            </div>
          </div>;
        })}
      </div>
    </div>

    <div className="banner-carousel__controls">
      <div className="banner-carousel__control-buttons">
        <button className="button button-outline" type="button" aria-label="Previous banner" onClick={() => moveBy(-1)} disabled={isAnimating}>Previous</button>
        <button
          className="button button-gold"
          type="button"
          aria-label={isManuallyPaused ? 'Resume automatic rotation' : 'Pause automatic rotation'}
          aria-pressed={isManuallyPaused}
          onClick={() => setIsManuallyPaused(paused => !paused)}
        >{isManuallyPaused ? 'Play' : 'Pause'}</button>
        <button className="button button-outline" type="button" aria-label="Next banner" onClick={() => moveBy(1)} disabled={isAnimating}>Next</button>
      </div>
      <div className="banner-carousel__dots" role="group" aria-label="Choose a banner">
        {bannerSlides.map((slide, index) => <button
          key={slide.image}
          className={`banner-carousel__dot${index === activeIndex ? ' is-active' : ''}`}
          type="button"
          aria-label={`Show ${slide.title} banner`}
          aria-current={index === activeIndex ? 'true' : undefined}
          onClick={() => goToSlide(index)}
          disabled={isAnimating}
        ><span /></button>)}
      </div>
    </div>
  </section>;
}
