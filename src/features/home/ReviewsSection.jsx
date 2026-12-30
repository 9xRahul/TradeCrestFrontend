import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { SectionHeader } from '../../components/common/SectionHeader';
import './ReviewsSection.css';

function getInitials(name) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');
}

function ReviewCard({ review }) {
  return (
    <article className="tc-review-card">
      <div className="tc-review-card__top">
        <div
          className="tc-review-card__stars"
          aria-label={`${review.rating} out of 5 stars`}
        >
          {Array.from({ length: 5 }, (_, idx) => {
            const filled = idx < review.rating;
            return (
              <Star
                key={idx}
                size={16}
                className={filled ? 'tc-star--filled' : 'tc-star--empty'}
                fill={filled ? 'currentColor' : 'none'}
                aria-hidden="true"
              />
            );
          })}
        </div>
        <Quote size={18} className="tc-review-card__quote-icon" aria-hidden="true" />
      </div>

      <p className="tc-review-card__comment">&ldquo;{review.comment}&rdquo;</p>

      <div className="tc-review-card__author">
        <span className="tc-review-card__avatar" aria-hidden="true">
          {getInitials(review.name)}
        </span>
        <div>
          <strong className="tc-review-card__name">{review.name}</strong>
          <span className="tc-review-card__course">{review.course}</span>
        </div>
      </div>
    </article>
  );
}

/**
 * Student reviews carousel supporting continuous auto-scroll,
 * Next/Previous buttons, touch swipe, mouse drag, and trackpad scroll.
 */
export function ReviewsSection({ reviews = [] }) {
  const viewportRef = useRef(null);
  const groupRef = useRef(null);
  const isPausedRef = useRef(false);
  const resumeTimerRef = useRef(null);
  const floatScrollRef = useRef(0);
  const dragStateRef = useRef({ isDragging: false, startX: 0, startScrollLeft: 0 });
  const [isDragging, setIsDragging] = useState(false);

  const pauseTemporarily = (delayMs = 1500) => {
    isPausedRef.current = true;
    if (resumeTimerRef.current) {
      window.clearTimeout(resumeTimerRef.current);
    }
    resumeTimerRef.current = window.setTimeout(() => {
      const viewport = viewportRef.current;
      if (viewport) {
        floatScrollRef.current = viewport.scrollLeft;
      }
      isPausedRef.current = false;
    }, delayMs);
  };

  useEffect(() => {
    const viewport = viewportRef.current;
    const group = groupRef.current;
    if (!viewport || !group || reviews.length === 0) return undefined;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    floatScrollRef.current = viewport.scrollLeft;
    let frameId = 0;
    let lastTime = performance.now();
    const speedPxPerSec = 42;

    const step = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!isPausedRef.current && !dragStateRef.current.isDragging) {
        floatScrollRef.current += speedPxPerSec * dt;
        const loopWidth = group.offsetWidth;
        if (loopWidth > 0 && floatScrollRef.current >= loopWidth) {
          floatScrollRef.current -= loopWidth;
        }
        viewport.scrollLeft = floatScrollRef.current;
      }

      frameId = window.requestAnimationFrame(step);
    };

    frameId = window.requestAnimationFrame(step);
    return () => {
      window.cancelAnimationFrame(frameId);
      if (resumeTimerRef.current) {
        window.clearTimeout(resumeTimerRef.current);
      }
    };
  }, [reviews]);

  if (reviews.length === 0) return null;

  const handleLoopBoundary = () => {
    const viewport = viewportRef.current;
    const group = groupRef.current;
    if (!viewport || !group) return;
    const loopWidth = group.offsetWidth;
    if (loopWidth <= 0) return;

    if (viewport.scrollLeft >= loopWidth) {
      viewport.scrollLeft -= loopWidth;
      floatScrollRef.current = viewport.scrollLeft;
    }
  };

  const scrollByCard = (direction) => {
    const viewport = viewportRef.current;
    const group = groupRef.current;
    if (!viewport || !group) return;

    // Pause auto-scroll so rAF does not cancel smooth scrolling.
    pauseTemporarily(1800);

    const loopWidth = group.offsetWidth;
    const stepDistance = window.innerWidth <= 640 ? 290 : 380;
    let currentLeft = viewport.scrollLeft;

    if (direction < 0 && currentLeft < stepDistance && loopWidth > 0) {
      currentLeft += loopWidth;
      viewport.scrollLeft = currentLeft;
    }

    const targetLeft = currentLeft + direction * stepDistance;
    floatScrollRef.current = targetLeft;
    viewport.scrollTo({ left: targetLeft, behavior: 'smooth' });
  };

  const handlePointerDown = (event) => {
    if (event.pointerType === 'touch') return;
    const viewport = viewportRef.current;
    if (!viewport) return;

    isPausedRef.current = true;
    dragStateRef.current = {
      isDragging: true,
      startX: event.clientX,
      startScrollLeft: viewport.scrollLeft,
    };
    setIsDragging(true);
  };

  const handlePointerMove = (event) => {
    if (!dragStateRef.current.isDragging) return;
    const viewport = viewportRef.current;
    if (!viewport) return;

    const deltaX = event.clientX - dragStateRef.current.startX;
    const nextLeft = dragStateRef.current.startScrollLeft - deltaX;
    viewport.scrollLeft = nextLeft;
    floatScrollRef.current = nextLeft;
  };

  const stopDragging = () => {
    if (!dragStateRef.current.isDragging) return;
    dragStateRef.current.isDragging = false;
    setIsDragging(false);
    if (viewportRef.current) {
      floatScrollRef.current = viewportRef.current.scrollLeft;
    }
  };

  return (
    <section id="reviews" className="section tc-reviews-section">
      <div className="container tc-reviews__header-row">
        <SectionHeader
          eyebrow="Student Reviews"
          title="Trusted by Aspiring & Active Traders"
          subtitle="Feedback from students in our Essential (Fundamentals & Equity) and Pro (Fundamentals, Equity & Derivatives) programs backed by 5 years mentor support."
        />

        <div className="tc-reviews__controls" aria-label="Scroll student reviews">
          <button
            type="button"
            className="tc-reviews__nav-btn"
            onClick={() => scrollByCard(-1)}
            aria-label="Previous review"
          >
            <ChevronLeft size={18} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="tc-reviews__nav-btn"
            onClick={() => scrollByCard(1)}
            aria-label="Next review"
          >
            <ChevronRight size={18} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div
        ref={viewportRef}
        className={`tc-reviews__viewport ${isDragging ? 'tc-reviews__viewport--dragging' : ''}`}
        onMouseEnter={() => {
          isPausedRef.current = true;
        }}
        onMouseLeave={() => {
          if (viewportRef.current) {
            floatScrollRef.current = viewportRef.current.scrollLeft;
          }
          isPausedRef.current = false;
          stopDragging();
        }}
        onTouchStart={() => {
          isPausedRef.current = true;
        }}
        onTouchEnd={() => pauseTemporarily(1400)}
        onFocus={() => {
          isPausedRef.current = true;
        }}
        onBlur={() => {
          if (viewportRef.current) {
            floatScrollRef.current = viewportRef.current.scrollLeft;
          }
          isPausedRef.current = false;
        }}
        onScroll={handleLoopBoundary}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={stopDragging}
        onPointerCancel={stopDragging}
        aria-label="Scrollable student reviews"
      >
        <div className="tc-reviews__track">
          <div ref={groupRef} className="tc-reviews__group">
            {reviews.map((review) => (
              <ReviewCard key={`primary-${review.id}`} review={review} />
            ))}
          </div>
          <div className="tc-reviews__group" aria-hidden="true">
            {reviews.map((review) => (
              <ReviewCard key={`duplicate-${review.id}`} review={review} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
