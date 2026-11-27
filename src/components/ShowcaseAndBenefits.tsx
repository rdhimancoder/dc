import React, { useEffect, useRef, useState } from 'react';
import {
  BENEFIT_METRICS,
  BENEFIT_POINTS,
  PORTFOLIO_PROJECTS,
  TESTIMONIALS,
} from '../data/studioData';

export const ShowcaseAndBenefits: React.FC = () => {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const groupRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);
  const resumeTimerRef = useRef<number | null>(null);

  const pauseTemporarily = (ms = 2500) => {
    setIsPaused(true);
    if (resumeTimerRef.current) {
      window.clearTimeout(resumeTimerRef.current);
    }
    resumeTimerRef.current = window.setTimeout(() => {
      setIsPaused(false);
    }, ms);
  };

  useEffect(() => {
    const prefersReducedMotion =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let rafId = 0;
    let lastTime = performance.now();
    const pixelsPerSecond = 38;

    const tick = (now: number) => {
      const dt = (now - lastTime) / 1000;
      lastTime = now;

      const scroller = scrollerRef.current;
      const group = groupRef.current;

      if (scroller && group && !isPaused) {
        const halfWidth = group.offsetWidth;
        if (halfWidth > 0) {
          scroller.scrollLeft += pixelsPerSecond * dt;
          if (scroller.scrollLeft >= halfWidth) {
            scroller.scrollLeft -= halfWidth;
          } else if (scroller.scrollLeft < 0) {
            scroller.scrollLeft += halfWidth;
          }
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      if (resumeTimerRef.current) {
        window.clearTimeout(resumeTimerRef.current);
      }
    };
  }, [isPaused]);

  const renderTestimonialCards = (keyPrefix: string, isClone = false) =>
    TESTIMONIALS.map((item, idx) => (
      <article
        key={`${keyPrefix}-${item.initials}-${item.name}-${idx}`}
        aria-hidden={isClone || undefined}
        className="w-[82vw] sm:w-[340px] md:w-[360px] shrink-0 p-5 md:p-6 rounded-xl border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container flex flex-col justify-between gap-6"
      >
        <div className="flex flex-col gap-3.5">
          <div
            className="flex items-center gap-1 text-light-secondary dark:text-dark-secondary"
            aria-label={isClone ? undefined : '5 out of 5 stars'}
          >
            <span className="font-mono text-[13px] tracking-wider">★★★★★</span>
          </div>
          <p className="font-body text-[15px] leading-[24px] text-light-on-surface dark:text-dark-on-surface text-pretty">
            &ldquo;{item.quote}&rdquo;
          </p>
        </div>

        <footer className="flex items-center gap-3 pt-4 border-t border-light-outline-variant dark:border-dark-outline-variant">
          <span className="w-10 h-10 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary flex items-center justify-center font-mono text-[12px] font-semibold shrink-0">
            {item.initials}
          </span>
          <div className="flex flex-col min-w-0">
            <span className="font-title text-[15px] md:text-[16px] font-semibold text-light-on-surface dark:text-dark-on-surface truncate">
              {item.name}
            </span>
            <span className="font-body text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
              {item.role}
            </span>
          </div>
        </footer>
      </article>
    ));

  return (
    <>
      {/* 6. Portfolio Showcase (#showcase) — Exact Order & ★ New Badge */}
      <section
        id="showcase"
        className="py-12 md:py-24 border-b border-light-outline-variant dark:border-dark-outline-variant"
      >
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="flex flex-col gap-2 mb-8 md:mb-10 max-w-2xl">
            <span className="font-mono text-[12px] md:text-[13px] font-medium text-light-secondary dark:text-dark-secondary uppercase tracking-wider">
              Portfolio
            </span>
            <h2 className="font-headline text-[28px] leading-[1.18] md:text-[44px] md:leading-[1.12] tracking-[-0.025em] font-bold text-light-on-surface dark:text-dark-on-surface text-balance">
              Projects That Speak Results
            </h2>
            <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
              Real projects delivering exceptional digital experiences for real businesses.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 items-stretch">
            {PORTFOLIO_PROJECTS.map((project) => (
              <a
                key={project.id}
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`relative group p-5 md:p-6 rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container transition-colors duration-150 flex flex-col justify-between gap-4 h-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                  project.isNew
                    ? 'border-2 border-light-secondary dark:border-dark-secondary hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-high'
                    : 'border border-light-outline-variant dark:border-dark-outline-variant hover:border-light-secondary dark:hover:border-dark-secondary'
                }`}
              >
                {project.isNew && (
                  <span
                    aria-label="New project"
                    className="absolute top-3.5 right-3.5 md:top-4 md:right-4 inline-flex items-center px-2.5 py-0.5 rounded-full bg-light-secondary dark:bg-dark-secondary text-light-on-secondary dark:text-dark-on-secondary font-mono text-[11px] font-medium"
                  >
                    ★ New
                  </span>
                )}

                <div className="flex flex-col gap-3 flex-1">
                  <header className={`flex flex-col gap-1 ${project.isNew ? 'pr-16' : ''}`}>
                    <span className="font-mono text-[11px] font-medium text-light-secondary dark:text-dark-secondary">
                      {project.tag}
                    </span>
                    <h3 className="font-title text-[19px] md:text-[20px] leading-[26px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                      {project.title}
                    </h3>
                  </header>

                  <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                    {project.description}
                  </p>
                </div>

                <footer className="pt-3.5 border-t border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between gap-2">
                  <span className="font-body text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {project.client}
                  </span>
                  <span className="font-label text-[14px] font-semibold text-light-secondary dark:text-dark-secondary group-hover:underline whitespace-nowrap shrink-0">
                    Visit Project →
                  </span>
                </footer>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 7A. Benefits Section (#benefits) */}
      <section
        id="benefits"
        className="py-12 md:py-24 bg-light-surface-container-low dark:bg-dark-surface-container-low border-b border-light-outline-variant dark:border-dark-outline-variant"
      >
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Title + Performance Metrics Grid */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <div className="flex flex-col gap-2">
                <span className="font-mono text-[12px] md:text-[13px] font-medium text-light-secondary dark:text-dark-secondary uppercase tracking-wider">
                  Why Choose Us?
                </span>
                <h2 className="font-headline text-[26px] leading-[32px] md:text-[36px] md:leading-[42px] tracking-[-0.02em] font-semibold text-light-on-surface dark:text-dark-on-surface text-balance">
                  The Dhiman Codes Advantage
                </h2>
              </div>

              <dl className="grid grid-cols-2 gap-3 md:gap-4">
                {BENEFIT_METRICS.map((metric) => {
                  const toneClass =
                    metric.tone === 'success'
                      ? 'text-success dark:text-success-bright'
                      : metric.tone === 'accent'
                      ? 'text-light-secondary dark:text-dark-secondary'
                      : 'text-light-on-surface dark:text-dark-on-surface';

                  return (
                    <div
                      key={metric.label}
                      className="p-4 rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container flex flex-col gap-1"
                    >
                      <dt className="font-mono text-[11px] font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        {metric.label}
                      </dt>
                      <dd className={`font-headline text-[24px] md:text-[26px] leading-[32px] font-semibold tabular-nums ${toneClass}`}>
                        {metric.value}
                      </dd>
                    </div>
                  );
                })}
              </dl>
            </div>

            {/* Right: 4 Key Benefits List */}
            <div className="lg:col-span-7 divide-y divide-light-outline-variant dark:divide-dark-outline-variant border-y border-light-outline-variant dark:border-dark-outline-variant">
              {BENEFIT_POINTS.map((point) => (
                <div
                  key={point.title}
                  className="py-5 md:py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-6"
                >
                  <h3 className="font-title text-[19px] md:text-[20px] leading-[28px] font-semibold text-light-on-surface dark:text-dark-on-surface sm:w-64 shrink-0">
                    {point.title}
                  </h3>
                  <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                    {point.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7B. Testimonials Section (#testimonials) */}
      <section
        id="testimonials"
        className="py-12 md:py-24 border-b border-light-outline-variant dark:border-dark-outline-variant"
      >
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="flex flex-col gap-2 mb-8 md:mb-10 max-w-2xl">
            <span className="font-mono text-[12px] md:text-[13px] font-medium text-light-secondary dark:text-dark-secondary uppercase tracking-wider">
              Testimonials
            </span>
            <h2 className="font-headline text-[26px] leading-[32px] md:text-[36px] md:leading-[42px] tracking-[-0.02em] font-semibold text-light-on-surface dark:text-dark-on-surface text-balance">
              What Our Clients Say
            </h2>
          </div>

          <div
            ref={scrollerRef}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onTouchStart={() => pauseTemporarily(3000)}
            onTouchMove={() => pauseTemporarily(3000)}
            onWheel={() => pauseTemporarily(2000)}
            className="dhiman-marquee-scroller relative w-full"
          >
            <div className="dhiman-marquee-track">
              <div
                ref={groupRef}
                className="dhiman-marquee-group gap-5 md:gap-6 pr-5 md:pr-6"
              >
                {renderTestimonialCards('primary', false)}
              </div>

              <div
                className="dhiman-marquee-group gap-5 md:gap-6 pr-5 md:pr-6"
                aria-hidden="true"
              >
                {renderTestimonialCards('clone', true)}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};